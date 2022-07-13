import axios from 'axios';

const apiUrl = 'http://5.161.119.190:2040/campaign/launchCampaigns';

const launchCampaign = async (token: string | null = 'invalid_token') => {
    const campaignId = localStorage.getItem('campaignId')
    const templateId = localStorage.getItem('templateId')
    await axios.post(`${apiUrl}/${campaignId}/${templateId}`, {}, { headers: { "Authorization": `Bearer ${token}` } });
}

export default launchCampaign;