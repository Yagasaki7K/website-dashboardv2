type IModal = {
    onClose(data: any): any;
    handle(data: any): any;
    children: JSX.Element,
}

const GenericModal: React.FC<IModal> = ({ onClose = () => { }, handle = () => { }, children }: IModal) => {
    return (
        <div className="modalBackground">
            <div className="modalContainer">
                <div className="addCampaign">
                    <div className="headerCampaign">
                        <p>Ações da Campanha</p>
                        <button type="button" onClick={ onClose }>X</button>
                    </div>
                    <div className="bodyCampaign">
                        <form encType="multipart/form-data" method="post">
                            {children}
                            <button type="button" className="cancelCampaign" onClick={ onClose }>Cancelar</button>
                            <button type="button" className="saveCampaign" onClick={ handle }>Salvar</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default GenericModal;