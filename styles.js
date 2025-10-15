import { StyleSheet } from 'react-native';


const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: '#c5dbf0ff',
		alignItems: 'center',
		justifyContent: 'center',
		padding: 16,
	},
	title: {
		fontSize: 20,
		fontWeight: 'bold',
		color: '#7e2020ff',
		marginBottom: 16,
	},
	button: {
		backgroundColor: '#1c6b6bff',
        padding: 10,
        width: '80%',
		color: '#642b2bff',
	},
	input: {
		width: '80%',
		padding: 10,
		marginVertical: 8,
		borderColor: '#7a3e92ff',
		backgroundColor: '#466b6b71',
		borderWidth: 1,
		borderRadius: 8,
		fontSize: 16,
		color: '#572c2cff',
	},
	list_user:{
		padding: 10,
		marginVertical: 8,
		borderColor: '#0f0f0fff',
		backgroundColor: '#3f9c9c71',
		borderWidth: 1,
		borderRadius: 8,
		fontSize: 16,
		color: '#8a4b4bff',
	},
	userCard: {
		backgroundColor: '#ffffff',
		margin: 8,
		padding: 16,
		borderRadius: 12,
		shadowColor: '#702d2dff',
		shadowOffset: {
			width: 0,
			height: 2,
		},
		shadowOpacity: 0.25,
		shadowRadius: 3.84,
		elevation: 5,
		borderWidth: 1,
		borderColor: '#582222ff',
	},
	userInfo: {
		fontSize: 16,
		marginBottom: 6,
		color: '#554b4bff',
	},
	userLabel: {
		fontWeight: 'bold',
		color: '#504040ff',
	},
	flatListContainer: {
		flex: 1,
		width: '100%',
		paddingHorizontal: 8,
	}
});

export default styles;