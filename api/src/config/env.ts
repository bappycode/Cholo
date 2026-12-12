import 'dotenv/config';

const getEnvValue = (key:string) => {
    const value = process.env[key];
    return value;
}

export const getGemeniKey = () => {
    const values = {
        gemeni_api_key: getEnvValue('GEMENI_API_KEY'),
        gemeni_model: getEnvValue('GEMENI_AI_MODEL')
    }
    return values
}

export const env = {
    mongo_user : process.env.DB_USER
}