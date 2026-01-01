import axios from 'axios'

const weatherService = {
	async getWeather(latitude, longitude) {
		try {
			const { data } = await axios.get(
				`https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=c3279e58d120d06cf241cb1d5be970a9&units=metric`
			)
			return data
		} catch (error) {
			console.log(error)
		}
	},
}

export default weatherService
