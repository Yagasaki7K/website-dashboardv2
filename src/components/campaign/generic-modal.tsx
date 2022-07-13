type IModal = {
    onClose(data: any): any;
    handle(data: any): any;
    children: JSX.Element,
}

const GenericModal: React.FC<IModal> = ({ onClose = () => { }, handle = () => { }, children }: IModal) => {
    return (
        <div>
            <button type="button" onClick={ onClose }>X</button>
            {children}
            <div>
                <button type="button" onClick={ onClose }>Não</button>
                <button type="button" onClick={ handle }>Sim</button>
            </div>
        </div>
    )
}

export default GenericModal;