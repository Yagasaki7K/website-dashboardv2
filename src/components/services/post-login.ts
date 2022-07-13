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

const apiUrl = 'http://5.161.119.190:2040/users/login';

const postLogin = async ({ email, password }: ILoginUser): Promise<IToken> => {
  const response = await axios.post(apiUrl, { email, password })

  return response.data;
}

export default postLogin;