import axios from 'axios';

type IToken = {
  token: string;
  user: {
    name: string,
    email: string,
  }
}

type ILoginUser = {
  email: string;
  password: string;
}

const apiUrl = 'https://eslaser.2be.chat/users/login';

const postLogin = async ({ email, password }: ILoginUser): Promise<IToken> => {
  const response = await axios.post(apiUrl, { email, password })

    // const response = { data: { token: 'token', user: { name: 'adjksf', email: "email@mail.com" }}}

  return response.data;
}

export default postLogin;