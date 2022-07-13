import axios from 'axios';
import { Campaign } from '../../protocols/protocols';

const apiUrl = 'http://5.161.119.190:2040/campaign/all';

const mocks = { data: [
	{
		"_id": "62c87d2e65d113874f2dc09b",
		"name": "Campanha",
		"opportunities": [
			{
				"name": "Iago Nascimento ",
				"phone": "21979552459",
				"_id": "62c87d2e65d113874f2dc09c",
				"status_message": "delivered",
				"timestampUpdate": "08/07/2022 - 15:55",
				"hasInterest": false,
				"needHelp": false,
				"search": "Já é cliente"
			},
			{
				"name": "Diego Souza",
				"phone": "21991538684",
				"_id": "62c87d2e65d113874f2dc09d",
				"status_message": "read",
				"timestampUpdate": "08/07/2022 - 15:54",
				"hasInterest": true,
				"needHelp": false
			}
		],
		"totalOfOpportunities": 2,
		"contactMade": 2,
		"created_at": "2022-07-08T18:53:34.145Z",
		"updated_at": "2022-07-08T18:53:34.145Z",
		"hasInterest": 1,
		"noContactReturn": 0,
		"notInterested": 1,
		"thereWasNoContact": 0
  },
  {
		"_id": "62c87d2e65d113874f2dc09b",
		"name": "Campanha",
		"opportunities": [
			{
				"name": "Iago Nascimento ",
				"phone": "21979552459",
				"_id": "62c87d2e65d113874f2dc09c",
				"status_message": "delivered",
				"timestampUpdate": "08/07/2022 - 15:55",
				"hasInterest": false,
				"needHelp": false,
				"search": "Já é cliente"
			},
			{
				"name": "Diego Souza",
				"phone": "21991538684",
				"_id": "62c87d2e65d113874f2dc09d",
				"status_message": "read",
				"timestampUpdate": "08/07/2022 - 15:54",
				"hasInterest": true,
				"needHelp": false
			}
		],
		"totalOfOpportunities": 2,
		"contactMade": 2,
		"created_at": "2022-07-08T18:53:34.145Z",
		"updated_at": "2022-07-08T18:53:34.145Z",
		"hasInterest": 1,
		"noContactReturn": 0,
		"notInterested": 1,
		"thereWasNoContact": 0
  },
  {
		"_id": "62c87d2e65d113874f2dc09b",
		"name": "Campanha",
		"opportunities": [
			{
				"name": "Iago Nascimento ",
				"phone": "21979552459",
				"_id": "62c87d2e65d113874f2dc09c",
				"status_message": "delivered",
				"timestampUpdate": "08/07/2022 - 15:55",
				"hasInterest": false,
				"needHelp": false,
				"search": "Já é cliente"
			},
			{
				"name": "Diego Souza",
				"phone": "21991538684",
				"_id": "62c87d2e65d113874f2dc09d",
				"status_message": "read",
				"timestampUpdate": "08/07/2022 - 15:54",
				"hasInterest": true,
				"needHelp": false
			}
		],
		"totalOfOpportunities": 2,
		"contactMade": 2,
		"created_at": "2022-07-08T18:53:34.145Z",
		"updated_at": "2022-07-08T18:53:34.145Z",
		"hasInterest": 1,
		"noContactReturn": 0,
		"notInterested": 1,
		"thereWasNoContact": 0
	}
]}

const getCampaigns = async (token: string): Promise<Campaign[]> => {
  const response = await axios.get(apiUrl, { headers: { "Authorization": `Bearer ${token}`, "Content-Type": "multipart/form-data" }})
  // const response = mocks
  return response.data;
}

export default getCampaigns;