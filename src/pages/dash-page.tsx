import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import TableElements from "../components/campaign/table-elements";
import getCampaigns from "../components/services/get-campaigns";
import logout from "../components/services/logout";
import { Campaign } from "../protocols/protocols";
import DashboardDetails from '../components/DashboardDetails';
import Navbar from "../components/navbar/navbar";
import CreateCampaign from "../components/campaign/create-campaign";
import GenericModal from "../components/campaign/generic-modal";
import LaunchCampaign from "../components/campaign/launch-campaign";
import launchCampaign from "../components/services/launch-campaign";
import deleteCampaign from "../components/services/delete-campaign";
import DeleteCampaign from "../components/campaign/delete-campaign";

const DashPage: React.FC = () => {
    const [campaigns, setCampaigns] = useState<Campaign[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isModalCampaignVisible, setIsModalCampaignVisible] = useState(false);
    const [isModalLaunchVisible, setIsModalLaunchVisible] = useState(false);
    const [isModalDeleteVisible, setIsModalDeleteVisible] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        if (campaigns.length) {
            setIsLoading(true);
        }
    })

    useEffect(() => {
        const token = localStorage.getItem('token') || 'invalid_token';
        getCampaigns(token).then((response) => {
        setCampaigns(response);
        }).catch((err) => {
        setIsLoading(false);
        if (err.response.data.error === 'Invalid Token') {
            logout();
            navigate("/login");
        }
        });
    }, [isModalCampaignVisible])

    return (
        <DashboardDetails>
            <Navbar />
            <section>
                {isModalCampaignVisible && <CreateCampaign onClose={() => setIsModalCampaignVisible(false)} />}
                {isModalLaunchVisible && <GenericModal onClose={() => setIsModalLaunchVisible(false)} handle={() => launchCampaign(localStorage.getItem('token'))}><LaunchCampaign /></GenericModal>}
                {isModalDeleteVisible && <GenericModal onClose={ () => setIsModalDeleteVisible(false) } handle={ () => deleteCampaign(localStorage.getItem('token')) }><DeleteCampaign /></GenericModal>}
                <button type="button" onClick={ () => setIsModalCampaignVisible(true) }>CRIAR CAMPANHA</button>
                
                <table id="campaign-table">
                    <thead>
                        <tr className="thead">
                            <th><span>NOME DA CAMPANHA</span></th>
                            <th><span className="campaign">DADOS DA CAMPANHA</span></th>
                            <th><span>AÇÕES</span></th>
                        </tr>
                    </thead>
                    {isLoading ? <TableElements campaigns={campaigns} handle={() => { setIsModalLaunchVisible(true) }} deleted={() => { setIsModalDeleteVisible(true) }} /> : <tbody><tr><td><span>...loading</span></td></tr></tbody>}
                </table>
                <ul></ul> {/* lista de paginas */}
            </section>
        </DashboardDetails>
    )
}

export default DashPage;