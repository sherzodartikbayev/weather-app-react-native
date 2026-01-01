import { StyleSheet, Text, TextInput, View } from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { weatherOptions } from '../constants/options'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { Button } from 'react-native'
import { useState } from 'react'

export default function Weather({ temp, name, condition, setWeather }) {
	const [query, setQuery] = useState()

	return (
		<LinearGradient
			style={styles.mainContainer}
			colors={weatherOptions[condition].gradient}
		>
			<View style={styles.container}>
				<MaterialCommunityIcons
					name={weatherOptions[condition].iconName}
					size={96}
					color='white'
				/>
				<View style={styles.flex}>
					<Text style={styles.temp}>{temp}° </Text>
					<Text style={styles.temp}>| {name}</Text>
				</View>
			</View>
			<View style={{ ...styles.container, ...styles.textContainer }}>
				<Text style={styles.title}>{weatherOptions[condition].title}</Text>
				<Text style={styles.description}>
					{weatherOptions[condition].description}
				</Text>
				<View style={styles.searchContainer}>
					<TextInput
						placeholder='City'
						style={styles.input}
						value={query}
						onChangeText={text => setQuery(text)}
					/>
					<Button
						title='Search'
						style={styles.btn}
						onPress={() => setWeather(query)}
					/>
				</View>
			</View>
		</LinearGradient>
	)
}

const styles = StyleSheet.create({
	mainContainer: {
		flex: 1,
	},
	container: {
		flex: 1,
		justifyContent: 'center',
		alignItems: 'center',
	},
	temp: {
		fontSize: 32,
		color: 'white',
	},
	flex: {
		flexDirection: 'row',
		alignItems: 'center',
	},
	textContainer: {
		paddingHorizontal: 40,
		flex: 1,
		justifyContent: 'center',
		alignItems: 'flex-start',
	},
	title: {
		color: 'white',
		fontSize: 35,
		fontWeight: 300,
		marginBottom: 10,
		textAlign: 'left',
	},
	description: {
		color: 'white',
		fontSize: 24,
		fontWeight: '600',
		marginBottom: 10,
		textAlign: 'left',
	},
	searchContainer: {
		backgroundColor: '#e8e8e8',
		width: '100%',
		padding: 10,
		marginTop: 10,
		position: 'relative',
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
		borderRadius: 10,
	},
	input: {
		width: '70%',
	},
	btn: {
		width: '30%',
	},
})
