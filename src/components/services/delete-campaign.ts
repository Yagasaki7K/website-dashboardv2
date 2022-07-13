import axios from 'axios';

const apiUrl = 'http://5.161.119.190:2040/campaign/delete';

const deleteCampaign = async (token: string | null = 'invalid_token') => {
    const campaignId = localStorage.getItem('campaignId')
    await axios.post(`${apiUrl}/${campaignId}`, {},{ headers: { "Authorization": `Bearer ${token}` } });
}

export default deleteCampaign;