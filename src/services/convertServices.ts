import axios from 'axios'
const cache: {
    [conversion: string]: {
        rate: number
        timestamp: number
    }
} = {}
export class convertServices {

    async convertService({ from, to, value }: { from: string; to: string; value: number }
    ) {

        const cacheTime = 120000

        if (!from || !to) {
            throw new Error('As moedas são obrigatórias para conversão')
        }

        if (value <= 0) {
            throw new Error('O valor precisa ser um número positivo')
        }
        if (from === to) {
            throw new Error('Não é possivel fazer esta conversão')
        }
        from = from.toUpperCase()
        to = to.toUpperCase()


        if (cache[`${from}-${to}`]) {
            const now = Date.now()
            const rate = cache[`${from}-${to}`].rate
            const timeStamp = cache[`${from}-${to}`].timestamp
            if (now - timeStamp < cacheTime) {
                return {
                    convertedValue: value * rate,
                    rate,
                    cache: true
                }
            }
        }
        try {
            const response = await axios.get(
                `https://economia.awesomeapi.com.br/json/last/${from}-${to}`
            )

            const pair = `${from}${to}`
            const rate = Number(response.data[pair].bid)

            if (!rate) {
                throw new Error('Moedas invalidas')
            }
            const convertedValue = value * rate
            cache[`${from}-${to}`] = {
                rate,
                timestamp: Date.now()
            }


            return {
                convertedValue,
                rate,
                cache: false
            }

        } catch (error) {
            throw new Error('Erro na API externa.', { cause: error })
        }

    }
}
