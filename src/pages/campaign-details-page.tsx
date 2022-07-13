import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import MetricElements from "../components/campaign-details/metric-elements";
import TableOpportunities from "../components/campaign-details/table-elements";
import DashboardDetails from "../components/DashboardDetails";
import CampaignDetails from "../components/CampaignDetails";
import Navbar from "../components/navbar/navbar";
import getCampaigns from "../components/services/get-campaigns";
import logout from "../components/services/logout";
import { Campaign } from "../protocols/protocols";

const CampaignDetailsPage: React.FC = () => {
    const [campaign, setCampaign] = useState<Campaign | undefined>();
    const [hasError, setHasError] = useState<any>();
    const navigate = useNavigate();
    const location = useLocation();

    const campaignId = location.pathname.slice(10);

    useEffect(() => {
        const token = localStorage.getItem('token') || 'invalid_token';
        getCampaigns(token).then((response) => {
            const campaignExist = response.find((element) => {
                if (element._id === campaignId) {
                    setCampaign(element);
                    return element;
                }
            })
            if (!campaignExist) setHasError({ message: 'campanha não existe' })
        }).catch((err) => {
            if (err.response.data.error === 'Invalid Token') {
                logout();
                navigate("/login");
            }
        });
    }, [])
    
    return (
        <DashboardDetails>
            <Navbar />
            <CampaignDetails>
            {hasError && <h1>{ hasError.message }</h1>}
            {campaign && <div>
                <section>
                    <div>
                        <h3>detalhes da campanha: { campaign.name }</h3>
                    </div>
                    <MetricElements campaign={campaign} />
                    <table>
                        <thead>
                            <tr>
                                <th>
                                    nome da oportunidade
                                </th>
                                <th>
                                    telefone(s)
                                </th>
                                <th>
                                    comentário
                                </th>
                            </tr>
                        </thead>
                        <TableOpportunities opportunities={ campaign.opportunities }/>
                    </table>
                </section>
            </div>
            }
            </CampaignDetails>
        </DashboardDetails>
    )
}

export default CampaignDetailsPage;