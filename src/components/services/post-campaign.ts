import axios from 'axios';

type ICampaign = {
    campaignName: string;
    file: any;
    token: string;
}

const apiUrl = 'http://5.161.119.190:2040/campaign/createCampaign-xls';

const postCampaign = async ({ campaignName, file, token }: ICampaign) => {
    const formData = new FormData();
    formData.append('file',file)
    
    const response = await axios.post(`${apiUrl}/${campaignName}`, formData, { headers: { "Authorization": `Bearer ${token}` } });

    return response.data;
}

export default postCampaign;
;