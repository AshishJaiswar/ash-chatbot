const converstions = new Map<string, string | undefined>();

const getLastResponseId = (conversationId: string): string | undefined => {
  return converstions.get(conversationId);
};

const setLastResponseId = (
  conversationId: string,
  responseId?: string,
): void => {
  converstions.set(conversationId, responseId);
};

export const conversationRepository = {
  getLastResponseId,
  setLastResponseId,
};
