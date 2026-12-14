import { useOutletContext } from "react-router-dom";

import { useAuth } from "../../features/auth/hooks/useAuth";

import type { WorkspaceResponse } from "../../features/workspaces/types/workspace.types";

import Avatar from "../../components/avatars/Avatar";

export default function DashboardPage() {
  const { user } = useAuth();

  // recebe o workspace através do outlet
  const workspace = useOutletContext<WorkspaceResponse>();

  const firstName = user?.fullName.trim().split(/\s+/)[0];

  return (
    <section>
      <title>{`${workspace.name} | RepoMind`}</title>
      <h1>Olá, {firstName}!</h1>

      <p>Bem-vindo ao teu workspace.</p>

      <Avatar name={workspace.name} variant="workspace" size={64} />

      <h2>{workspace.name}</h2>

      <p>Permissão: {workspace.role}</p>

      <p>ID: {workspace.id}</p>

      <p>
        Criado em: {new Date(workspace.createdAt).toLocaleDateString("pt-PT")}
      </p>

      <p>Aqui serão apresentados os projetos, tarefas e estatísticas.</p>
    </section>
  );
}
