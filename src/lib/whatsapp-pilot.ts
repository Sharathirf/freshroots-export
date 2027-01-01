/** Pure conversation logic. This module does not send messages or access customer records. */
export type PilotIntent = 'buyer' | 'supplier';
export type PilotStep = 'intent' | 'product' | 'quantity' | 'location' | 'complete';
export interface PilotLead {
  step: PilotStep;
  intent?: PilotIntent;
  product?: string;
  quantity?: number;
  unit?: string;
  location?: string;
}

export const newPilotLead = (): PilotLead => ({ step: 'intent' });

export function handlePilotReply(current: PilotLead, rawMessage: string): { lead: PilotLead; reply: string } {
  const input = rawMessage.trim();
  if (!input || input.length > 200) return { lead: current, reply: 'Please send a short reply, or ask for a team member.' };
  if (/^(human|agent|person|help)$/i.test(input)) return { lead: current, reply: 'A FreshRoots team member can help you with your enquiry.' };
  if (current.step === 'intent') {
    const buyer = /\b(buy|buyer|purchase)\b/i.test(input) || input === '1';
    const supplier = /\b(sell|seller|supplier|supply)\b/i.test(input) || input === '2';
    if (buyer === supplier) return { lead: current, reply: 'Would you like to buy or sell? Reply BUY or SELL.' };
    return { lead: { ...current, intent: buyer ? 'buyer' : 'supplier', step: 'product' }, reply: 'Which product are you interested in?' };
  }
  if (current.step === 'product') {
    return { lead: { ...current, product: input, step: 'quantity' }, reply: 'What quantity do you need or have available? Please include the unit, such as 500 nuts or 20 bags.' };
  }
  if (current.step === 'quantity') {
    const match = input.match(/^(\d+(?:\.\d+)?)\s+([a-zA-Z]+(?:\s+[a-zA-Z]+)?)$/);
    const quantity = match ? Number(match[1]) : NaN;
    if (!match || !Number.isFinite(quantity) || quantity <= 0 || quantity > 1000000000) {
      return { lead: current, reply: 'Please enter a positive quantity and unit, such as 500 nuts or 20 bags.' };
    }
    return { lead: { ...current, quantity, unit: match[2], step: 'location' }, reply: 'Which city or district is this for?' };
  }
  if (current.step === 'location') {
    if (input.length < 2) return { lead: current, reply: 'Please enter your city or district.' };
    return { lead: { ...current, location: input, step: 'complete' }, reply: 'Thank you. The FreshRoots team will review your enquiry and contact you here.' };
  }
  return { lead: current, reply: 'Thank you. A FreshRoots team member can continue the conversation with you.' };
}
