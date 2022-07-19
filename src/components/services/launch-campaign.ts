import axios from 'axios';

const apiUrl = 'https://eslaser.2be.chat/campaign/launchCampaigns';

const launchCampaign = async (token: string | null = 'invalid_token') => {
    const campaignId = localStorage.getItem('campaignId')
    const templateId = localStorage.getItem('templateId')
    await axios.post(`${apiUrl}/${campaignId}/${templateId}`, {}, { headers: { "Authorization": `Bearer ${token}` } });
}

export default launchCampaign;