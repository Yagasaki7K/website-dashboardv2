import { useState } from "react";
import postCampaign from "../services/post-campaign";

interface IModal {
    onClose(props: any): any;
}

const CreateCampaign: React.FC<IModal> = ({ onClose = () => {}}) => {
    const [campaignName, setCampaignName] = useState('');
    // const [campaignId, setCampaignId] = useState('');
    const [error, setError] = useState({ message: '' });
    const [selectedFile, setSelectedFile] = useState<any>({ name: null });

    const handle = async () => {
        console.log('file: ');
        
        console.log(selectedFile)
        postCampaign({ campaignName, file: selectedFile, token: localStorage.getItem('token') || 'invalid_token' })
            .then((response) => {
                console.log(response)
            })
            .catch((err) => console.log(err))
    }

    return (
        <div className="addCampaign">
            <div className="headerCampaign">
                <p>Adicionar Campanha</p>
                <button type="button" onClick={ onClose }>X</button>
            </div>
            <div className="bodyCampaign">
                <form encType="multipart/form-data" method="post">
                    {error.message && <span>{error.message}</span>}
                    <input name="campaign-name" type="text" placeholder="Nome da Campanha" onChange={({ target }) => { setCampaignName(target.value) }} />
                    <input accept="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" type="file" onChange={({ target }) => {
                        if (target && target.files) setSelectedFile(target.files[0])
                    }}/>
                    <button type="button" className="cancelCampaign" onClick={ onClose }>Cancelar</button>
                    <button type="button" className="saveCampaign" onClick={ handle }>Salvar</button>
                </form>
            </div>
        </div>
    )
}

export default CreateCampaign;