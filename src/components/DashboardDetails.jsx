import styled from 'styled-components'
import colors from './colors'

const DashboardDetails = styled.div`
    header {
        display: flex;
        background: ${colors.bluecian};
        padding: 1rem;
        justify-content: space-between;

        .logotipo {
            width: 100px;
            margin-left: 50px;

            .campaigns {
                margin-top: -75px;
                margin-left: 100px;

                ul {
                    list-style: none;
                    display: flex;
                    
                    li {
                        margin-right: 20px;

                        a {
                            text-decoration: none;
                            color: ${colors.whitelight};
                            font-size: 1.1rem;

                            :hover {
                                border-bottom: 1px solid ${colors.whitelight};
                            }
                        }
                    }
                }
            }
        }

        .avatarMenu {
            a {
                img {
                    width: 80px;
                    border-radius: 50%;
                    margin-bottom: -30px;
                    margin-right: 20px;
                }
            }

            button {
                border: none;
                font-size: 1.2rem;
                border-radius: 5px;
                padding: 10px;
                margin-bottom: 20px;
                cursor: pointer;
                background: ${colors.whitelight};
                color: ${colors.bluecian};
                box-shadow: 1px 1px 5px rgba(0, 0, 0, 0.2);

                :hover {
                    background: ${colors.bluecian};
                    color: ${colors.whitelight};
                    box-shadow: 2px 2px 10px rgba(0, 0, 0, 0.5);
                    transition: 2s;
                }
            }
        }
    }

    section {
        .modalBackground {
            width: 100vw;
            height: 100vh;
            background-color: rgba(200, 200, 200);
            position: fixed;
            display: flex;
            justify-content: center;
            align-items: center;

            .modalContainer {
                margin-top: -12rem;
                width: 400px;
                height: 220px;
                border-radius: 12px;
                background-color: white;
                box-shadow: rgba(0, 0, 0, 0.35) 0px 5px 15px;
                display: flex;
                flex-direction: column;
                padding: 25px;
            }

            .addCampaign {
                border: 1px solid ${colors.bluecian};
                border-radius: 20px;
                width: 25rem;
                margin-top: 0rem;
                margin-left: 1rem;

                @media (max-width: 1366px) {
                    margin-left: 0rem;
                }

                @media (max-width: 1024px) {
                    margin-left: 0rem;
                }


                .headerCampaign {
                    margin-left: 1rem;
                    margin-top: 1rem;

                    p {
                        font-size: 1.5rem;
                        color: ${colors.bluecian};
                        margin-left: 3rem;
                        margin-bottom: -3rem;
                    }

                    button {
                        margin-left: 21rem;
                    }
                }

                .bodyCampaign {
                    display: flex;
                    margin-left: 2rem;
                    margin-top: 1rem;
                    width: 40rem;

                    .createCampaign {
                        margin-left: 30px;
                    }

                    input[type='file'] {
                        color: transparent;
                    }

                    .saveCampaign {
                        margin-top: 2rem;
                        margin-bottom: 1rem;
                        margin-left: -12rem;
                        margin-right: 0;
                        background: ${colors.darkgreen};

                        :hover {
                            color: ${colors.whitelight}
                        }
                    }

                    .cancelCampaign {
                        margin-left: 10rem;
                        background: ${colors.grey};

                        :hover {
                            color: ${colors.whitelight}
                        }
                    }
                }

                .idTemplate {
                    margin-left: 5rem;
                }
            }
        }

        button {
            border: none;
            font-size: 1.2rem;
            border-radius: 5px;
            box-shadow: 2px 2px 10px rgba(0, 0, 0, 0.2);
            padding: 10px;
            margin-top: 10px;
            margin-left: 1650px;

            @media (max-width: 1440px) {
                margin-left: 1200px;
            }

            @media (max-width: 1366px) {
                margin-left: 1090px;
            }

            @media (max-width: 1024px) {
                margin-left: 770px;
            }

            cursor: pointer;
            background: ${colors.bluecian};
            color: ${colors.whitelight};

            :hover {
                background: ${colors.whitelight};
                color: ${colors.bluecian};
                box-shadow: 2px 2px 10px rgba(0, 0, 0, 0.5);
                transition: 2s;
            }
        }

        table {
            margin-top: 1rem;
            margin-left: 1rem;

            @media (max-width: 1366px) {
                margin-left: 1rem;
            }

            @media (max-width: 1440px) {
                margin-left: 1rem;
            }

            .thead {
                background: ${colors.bluecian};
                color: ${colors.whitelight};

                th {
                    padding: 10px;

                    span {
                        padding: 0 10rem;

                        @media (max-width: 1440px) {
                            padding: 0 0;
                        }

                        @media (max-width: 1366px) {
                            padding: 0 0;
                        }
                    }

                    .campaign {
                        padding: 0 10rem;

                        @media (max-width: 1366px) {
                            padding: 0 10rem;
                        }

                        @media (max-width: 1024px) {
                            padding: 0 6rem;
                        }
                    }
                }
            }

            tbody {
                background: ${colors.whitedark};
                .title {
                    font-size: 1rem;
                    padding-left: 10px;
                }

                .datas {
                    ul {
                        display: flex;
                        margin-left: 25px;

                        @media (max-width: 1440px) {
                            margin-left: -20px;
                        }

                        @media (max-width: 1366px) {
                            margin-left: -20px;
                        }

                        @media (max-width: 1024px) {
                            max-width: 450px;
                            margin-left: -30px;
                        }

                        li {
                            list-style: none;
                            width: 125px;


                            @media (max-width: 1440px) {
                                width: 110px;
                                padding: 10px;
                                font-size: 0.8rem;
                            }

                            @media (max-width: 1366px) {
                                width: 100px;
                                padding: 10px;
                                font-size: 0.8rem;
                            }

                            @media (max-width: 1024px) {
                                width: 100px;
                                height: 60px;
                                padding: 5px;
                                font-size: 0.6rem;
                            }

                            margin-right: 8px;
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

                .actions {
                    ul {
                        display: flex;
                        margin-left: -20px;

                        li {
                            list-style: none;
                            display: flex;
                            
                            a {
                                text-decoration: none;
                                background: ${colors.bluecian};
                                color: ${colors.whitelight};
                                padding: 10px;
                                font-size: 0.8rem;
                                border-radius: 5px;
                                box-shadow: 1px 1px 5px rgba(0, 0, 0, 0.5);
                                margin-right: 10px;
                                width: 62px;
                                justify-content: center;
                                text-align: center;
                                text-transform: uppercase;
                                cursor: pointer;

                                @media (max-width: 1440px) {
                                    width: 60px;
                                    font-size: 0.6rem;
                                }

                                @media (max-width: 1366px) {
                                    width: 50px;
                                    font-size: 0.6rem;
                                }
                            }
                        }
                    }
                }
            }
        }
    }
`

export default DashboardDetails