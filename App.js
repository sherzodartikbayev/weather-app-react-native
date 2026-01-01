import { useEffect, useState } from 'react'
import Loader from './components/loader'
import Weather from './components/weather'
import { Alert } from 'react-native'
import * as Location from 'expo-location'
import axios from 'axios'

export default function App() {
	const [isLoading, setIsLoading] = useState(false)
	const [location, setLocation] = useState(null)

	const getWeather = async (latitude, longitude) => {
		const { data } = await axios.get(
			`https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=c3279e58d120d06cf241cb1d5be970a9&units=metric`
		)
		setLocation(data)
		setIsLoading(false)
	}

	const setWeather = async query => {
		const { data } = await axios.get(
			`https://api.openweathermap.org/data/2.5/weather?q=${query}&appid=c3279e58d120d06cf241cb1d5be970a9&units=metric`
		)
		setLocation(data)
		setIsLoading(false)
	}

	const getCurrentLocation = async () => {
		try {
			const { status } = await Location.requestForegroundPermissionsAsync()
			if (status === 'granted') {
				Alert.alert('Permission to access location was denied')
				return
			}

			const {
				coords: { latitude, longitude },
			} = await Location.getCurrentPositionAsync()

			getWeather(latitude, longitude)
		} catch (error) {
			Alert.alert("I can't get your current location, so bad :(")
			console.log(error)
		}
	}

	useEffect(() => {
		getCurrentLocation()
	}, [])

	return isLoading ? (
		<Loader />
	) : (
		<Weather
			temp={location?.main?.temp}
			name={location?.name}
			condition={location?.weather[0]?.main}
			setWeather={setWeather}
		/>
	)
}
