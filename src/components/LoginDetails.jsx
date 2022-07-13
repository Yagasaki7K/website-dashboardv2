import styled from 'styled-components'
import colors from './colors'

const LoginDetails = styled.div`
    display: flex;
    justify-content: center;

    img {
        margin-top: -1rem;
        margin-bottom: 1rem;
        margin-left: 3.5rem;
    }
    
    section {
        margin-top: 20rem;

        @media (max-width: 1366px) {
            margin-top: 12rem;
        }
        
        border: 1px solid ${colors.lightgrey};
        padding: 30px 20px 30px 20px;
        border-radius: 15px;
        box-shadow: rgba(0, 0, 0, 0.24) 0px 3px 8px;
        font-family: 'Poppins', sans-serif;

        form {
            display: flex;
            flex-direction: column;
          
            input {
                margin-bottom: 1rem;
                font-size: 1rem;
                font-family: 'Poppins', sans-serif;
                border-radius: 5px;
                padding: 0.5rem;
                border: 1px solid ${colors.grey};
            }

            a {
              font-size: 1rem;
              margin: -0.4rem 0 -0.3rem 1rem;
            }
        }

        button {
            margin-top: 1.3rem;
            font-size: 1rem;
            border: none;
            background: ${colors.grey};
            color: #fff;
            padding: 0.313rem;
            border-radius: 15px;
            cursor: pointer;
            font-family: 'Poppins', sans-serif;

            :hover {
                transition: 1s;
                background: ${colors.darkgrey};
            }
        }
    }
`

export default LoginDetails