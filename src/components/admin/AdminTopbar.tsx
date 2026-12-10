'use client';
import { AdminUser } from '@/hooks/useAdminAuth';
import { Menu, X } from 'lucide-react';

interface Props {
  title: string;
  user: AdminUser | null;
  onLogout: () => void;
  onMenuClick?: () => void;   // ← nova
  menuOpen?: boolean;         // ← nova
}

export function AdminTopbar({ title, user, onLogout, onMenuClick, menuOpen }: Props) {

  const initials = user?.nome
    ? user.nome.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase()
    : '—';

  const today = new Date().toLocaleDateString('pt-BR', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return (
    <header className="cms-topbar">
      <div className="cms-topbar-left">
        <button
          type="button"
          className="cms-menu-toggle"
          onClick={onMenuClick}
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <h1 className="cms-topbar-title">{title}</h1>
      </div>

      <div className="cms-topbar-right">
        {/* Data atual */}
        <span className="ed-topbar-date">{today}</span>

        {/* Usuário */}
        {user && (
          <div className="cms-user-chip" onClick={onLogout} title="Clique para sair da sessão">
            <div className="cms-user-avatar">{initials}</div>
            <span className="cms-user-name">{user.nome.split(' ')[0]}</span>
          </div>
        )}
      </div>
    </header>
  );
}