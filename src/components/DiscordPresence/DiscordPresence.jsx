import React, { useState, useEffect, useRef } from 'react';
import { Music2, Code2, Copy, Check, MessageSquare, Gamepad2 } from 'lucide-react';
import SignatureCard, { SectionEyebrow } from '../Signature/SignatureCard';
import { portfolioData } from '../../data/portfolioData';

export default function DiscordPresence({
  defaultDiscordId = portfolioData.profile.discordId,
}) {
  const [discordId] = useState(() => {
    return localStorage.getItem('haruki_discord_id') || defaultDiscordId;
  });
  const [presence, setPresence] = useState(null);
  const [copied, setCopied] = useState(false);
  const wsRef = useRef(null);

  useEffect(() => {
    let isMounted = true;
    let heartbeatInterval = null;

    const fetchRestFallback = async () => {
      try {
        const res = await fetch(`https://api.lanyard.rest/v1/users/${discordId}`);
        const json = await res.json();
        if (json.success && isMounted) {
          setPresence(json.data);
        }
      } catch {
        // Silent fallback
      }
    };

    const connectWebSocket = () => {
      try {
        const ws = new WebSocket('wss://api.lanyard.rest/socket');
        wsRef.current = ws;

        ws.onmessage = (event) => {
          const data = JSON.parse(event.data);
          const { op, d } = data;

          if (op === 1) {
            heartbeatInterval = setInterval(() => {
              if (ws.readyState === WebSocket.OPEN) {
                ws.send(JSON.stringify({ op: 3 }));
              }
            }, d.heartbeat_interval);

            ws.send(JSON.stringify({ op: 2, d: { subscribe_to_id: discordId } }));
          } else if (op === 0 && isMounted) {
            setPresence(d);
          }
        };

        ws.onerror = () => fetchRestFallback();
        ws.onclose = () => {
          if (heartbeatInterval) clearInterval(heartbeatInterval);
        };
      } catch {
        fetchRestFallback();
      }
    };

    fetchRestFallback();
    connectWebSocket();

    return () => {
      isMounted = false;
      if (heartbeatInterval) clearInterval(heartbeatInterval);
      if (wsRef.current) wsRef.current.close();
    };
  }, [discordId]);

  const handleCopyTag = () => {
    const tag = presence?.discord_user?.username || portfolioData.profile.discordUsername;
    navigator.clipboard.writeText(tag);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const statusColors = {
    online: '#22C55E',
    idle: '#F59E0B',
    dnd: '#F43F5E',
    offline: '#64748B',
  };

  const statusLabels = {
    online: 'Online',
    idle: 'Away / Idle',
    dnd: 'Do Not Disturb',
    offline: 'Offline',
  };

  const status = presence?.discord_status || 'online';
  const user = presence?.discord_user;

  const avatarUrl = user?.avatar
    ? `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.${user.avatar.startsWith('a_') ? 'gif' : 'png'}?size=256`
    : portfolioData.profile.photo;

  const customStatusActivity = presence?.activities?.find((a) => a.type === 4);
  const vsCodeActivity = presence?.activities?.find(
    (a) =>
      a.name.toLowerCase().includes('visual studio') ||
      a.name.toLowerCase().includes('code') ||
      a.name.toLowerCase().includes('vsc')
  );
  const gameActivity = presence?.activities?.find(
    (a) =>
      a.type === 0 &&
      !a.name.toLowerCase().includes('visual studio') &&
      !a.name.toLowerCase().includes('code')
  );

  return (
    <SignatureCard className="p-6">
      <SectionEyebrow
        num="WS"
        label="DISCORD PRESENCE"
        meta={presence ? 'WEBSOCKET LIVE' : 'CONNECTING'}
      />

      {/* Identity Row */}
      <div className="flex items-start gap-4 mt-5">
        <div className="relative shrink-0">
          <img
            src={avatarUrl}
            alt="Discord Avatar"
            className="w-16 h-16 rounded-[12px] object-cover border border-[var(--sig-border)] bg-[var(--sig-surface)]"
          />
          <span
            className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full border-2 border-[var(--sig-bg)]"
            style={{ backgroundColor: statusColors[status] }}
            title={statusLabels[status]}
          />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h4 className="text-sm sm:text-base font-bold text-[var(--sig-text)] truncate">
              {user?.global_name || user?.username || portfolioData.profile.alias}
            </h4>
            <span className="sig-chip px-2 py-0.5 text-[10px]">
              @{user?.username || portfolioData.profile.discordUsername}
            </span>
          </div>

          {customStatusActivity?.state ? (
            <p className="text-xs text-[var(--sig-muted)] mt-1 italic line-clamp-1">
              &ldquo;{customStatusActivity.state}&rdquo;
            </p>
          ) : (
            <p className="text-[11px] text-[var(--sig-muted)] mt-1 flex items-center gap-1.5">
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: statusColors[status] }}
              />
              {statusLabels[status]}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-2 mt-3">
            <button
              type="button"
              onClick={handleCopyTag}
              className="sig-btn-ghost px-3 py-1.5 text-[11px] cursor-pointer"
              title="Copy Discord Username"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-[var(--sig-status-dot)]" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              <span>{copied ? 'Copied' : 'Copy Tag'}</span>
            </button>

            <a
              href={`https://discord.com/users/${discordId}`}
              target="_blank"
              rel="noreferrer"
              className="sig-btn-primary px-3 py-1.5 text-[11px]"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Direct Chat</span>
            </a>
          </div>
        </div>
      </div>

      {/* Live Activity Widgets */}
      {(presence?.listening_to_spotify || vsCodeActivity || gameActivity) && (
        <div className="space-y-2.5 mt-5 pt-4 border-t border-[var(--sig-divider)]">
          {presence?.listening_to_spotify && presence?.spotify && (
            <div className="sig-surface p-3 flex items-center gap-3">
              <img
                src={presence.spotify.album_art_url}
                alt="Album Art"
                className="w-10 h-10 rounded-[8px] object-cover border border-[var(--sig-border)] shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 text-[9px] font-bold tracking-[0.1em] text-[var(--sig-status-text)]">
                  <Music2 className="w-3 h-3" />
                  <span>SPOTIFY LIVE</span>
                </div>
                <div className="text-xs font-bold text-[var(--sig-text)] truncate mt-0.5">
                  {presence.spotify.song}
                </div>
                <div className="text-[11px] text-[var(--sig-muted)] truncate">
                  {presence.spotify.artist}
                </div>
              </div>
            </div>
          )}

          {vsCodeActivity && (
            <div className="sig-surface p-3 flex items-center gap-3">
              <div className="w-10 h-10 rounded-[8px] bg-[var(--sig-chip-bg)] border border-[var(--sig-chip-border)] text-[var(--sig-accent)] flex items-center justify-center shrink-0">
                <Code2 className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[9px] font-bold tracking-[0.1em] text-[var(--sig-accent)] uppercase">
                  {vsCodeActivity.name}
                </div>
                <div className="text-xs font-bold text-[var(--sig-text)] truncate mt-0.5">
                  {vsCodeActivity.details || 'Editing source code'}
                </div>
                {vsCodeActivity.state && (
                  <div className="text-[11px] text-[var(--sig-muted)] truncate">
                    {vsCodeActivity.state}
                  </div>
                )}
              </div>
            </div>
          )}

          {gameActivity && (
            <div className="sig-surface p-3 flex items-center gap-3">
              <div className="w-10 h-10 rounded-[8px] bg-[var(--sig-chip-bg)] border border-[var(--sig-chip-border)] text-[var(--sig-accent)] flex items-center justify-center shrink-0">
                <Gamepad2 className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[9px] font-bold tracking-[0.1em] text-[var(--sig-accent)] uppercase">
                  PLAYING
                </div>
                <div className="text-xs font-bold text-[var(--sig-text)] truncate mt-0.5">
                  {gameActivity.name}
                </div>
                {gameActivity.details && (
                  <div className="text-[11px] text-[var(--sig-muted)] truncate">
                    {gameActivity.details}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </SignatureCard>
  );
}
