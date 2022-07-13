export type Opportunity = {
  name: string;
  phone: string;
  _id: string;
  status_message: string;
  timestampUpdate: string;
  hasInterest: boolean;
  needHelp: boolean;
  search?: string;
}

export type Campaign = {
  _id: string;
  name: string;
  opportunities: Opportunity[];
  totalOfOpportunities: number;
  contactMade: number;
  created_at: string;
  updated_at: string;
  hasInterest: number;
  notInterested: number;
  noContactReturn: number;
  thereWasNoContact: number;
}