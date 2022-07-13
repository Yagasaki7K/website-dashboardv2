const LaunchCampaign: React.FC = () => {
    const handle = (id: string) => {
        localStorage.setItem('templateId', id);
    }

    return (
        <div>
            <div>
                <h3>Disparar campanha</h3>
            </div>
            <div>
                <label htmlFor="template-input">
                    <input id="template-input"type="text" placeholder="Id do template" onChange={ ({ target }) => handle(target.value)}/>
                </label>
            </div>
            <div>
                <span>Tem certeza que deseja disparar a campanha?</span>
            </div>
        </div>
    )
}

export default LaunchCampaign