import 'dotenv/config';

const getEnvValue = (key:string) => {
    const value = process.env[key];
    return value;
}

export const getGemeniKey = () => {
    const values = {
        gemeni_api_key: getEnvValue('GEMENI_API_KEY'),
        // '' when missing from .env: then Gemini answers with an error instead of the code not compiling.
        gemeni_model: getEnvValue('GEMENI_AI_MODEL') ?? ''
    }
    return values
}

export const env = {
    mongo_user : process.env.DB_USER
}