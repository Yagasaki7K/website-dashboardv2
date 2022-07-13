import styled from 'styled-components'
import colors from './colors'

const CampaignDetails = styled.div`
    section {
        margin-left: 28rem;

        @media (max-width: 1366px) {
            margin-left: 10rem;
        }

        @media (max-width: 1024px) {
            margin-left: 0rem;
        }

        h3 {
            font-size: 1.5rem;
            color: ${colors.bluecian};
            padding: 1rem;
            margin-left: 19rem;
            text-transform: uppercase;
        }

        .datas {
            ul {
                display: flex;
                margin-left: 25px;

                @media (max-width: 1366px) {
                    margin-left: 6rem;
                }

                @media (max-width: 1024px) {
                    max-width: 450px;
                    margin-left: 16rem;
                }

                li {
                    list-style: none;
                    width: 125px;

                    @media (max-width: 1366px) {
                        width: 100px;
                        padding: 10px;
                        font-size: 0.8rem;
                    }

                    @media (max-width: 1024px) {
                        width: 200px;
                        height: 60px;
                        padding: 10px;
                        font-size: 0.6rem;
                    }

                    margin-right: 10px;
                    text-transform: uppercase;
                    justify-content: center;
                    border-radius: 5px;
                    box-shadow: 1px 1px 5px rgba(0, 0, 0, 0.5);
                    text-align: center;
                    background: ${colors.whitelight};
                    color: ${colors.bluecian};
                    font-weight: bold;
                    padding: 10px;

                    span {
                        font-weight: bold;
                    }
                }
            }
        }

        table {
            margin-left: 4rem;

            th {
                text-transform: uppercase;
                font-weight: bold;
                color: ${colors.whitelight};
                font-size: 1.2rem;
                padding: 10px;
                text-align: center;
                background: ${colors.bluecian};
                width: 19rem;

            }

            tr { 
                td {
                    font-size: 1.1rem;
                    text-align: center;
                    height: 1.5rem;
                }
            }
        }
    }
`

export default CampaignDetails