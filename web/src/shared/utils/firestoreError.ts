export function getFirestoreErrorMessage(error: Error): string {
  const message = error.message;

  if (message.includes('index is currently building')) {
    return 'O índice do Firestore ainda está sendo criado (geralmente leva alguns minutos). Aguarde e recarregue a página, ou acompanhe em Firebase Console → Firestore → Indexes.';
  }

  if (message.includes('requires an index')) {
    return 'Esta consulta precisa de um índice no Firestore. Execute: npx firebase-tools@latest deploy --only firestore';
  }

  if (message.includes('Missing or insufficient permissions')) {
    return 'Sem permissão no Firestore. Verifique se você criou o cliente (workspace) e se as regras foram publicadas.';
  }

  return message;
}

export function sortByCreatedAtDesc<T extends { createdAt: Date }>(items: T[]): T[] {
  return [...items].sort(
    (first, second) => second.createdAt.getTime() - first.createdAt.getTime(),
  );
}
