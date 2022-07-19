import axios from 'axios';

const apiUrl = 'https://eslaser.2be.chat/campaign/delete';

const deleteCampaign = async (token: string | null = 'invalid_token') => {
    const campaignId = localStorage.getItem('campaignId')
    await axios.post(`${apiUrl}/${campaignId}`, {},{ headers: { "Authorization": `Bearer ${token}` } });
}

export default deleteCampaign;