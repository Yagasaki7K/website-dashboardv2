const LaunchCampaign: React.FC = () => {
    const handle = (id: string) => {
        localStorage.setItem('templateId', id);
    }

    return (
        <label htmlFor="template-input">
            <input id="template-input" type="text" className="idTemplate" placeholder="Id do template" onChange={ ({ target }) => handle(target.value)}/>
        <div>
            <span style={{marginLeft: '3rem'}}>Deseja disparar a campanha?</span>
        </div>
        </label>
    )
}

export default LaunchCampaign