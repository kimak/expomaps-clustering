import { StatusBar } from "expo-status-bar";
import { StyleSheet, View, Alert, Platform } from "react-native";
import { AppleMaps, GoogleMaps } from "expo-maps";

const TROYES_CAMERA_POSITION = {
					coordinates: { latitude: 48.2971626, longitude: 4.0746257 },
					zoom: 12,
				}};

const SAMPLE_MARKERS = [
	{
		id: "1",
		coordinates: { latitude: 48.2976, longitude: 4.0748 },
		title: "Cathédrale Saint-Pierre-et-Saint-Paul",
		subtitle: "Historic Gothic cathedral",
	},
	{
		id: "2",
		coordinates: { latitude: 48.2965, longitude: 4.0735 },
		title: "Musée d'Art Moderne",
		subtitle: "Modern art museum",
	},
	{
		id: "3",
		coordinates: { latitude: 48.2968, longitude: 4.0742 },
		title: "Place Alexandre Israël",
		subtitle: "Central town square",
	},
	{
		id: "4",
		coordinates: { latitude: 48.2945, longitude: 4.0695 },
		title: "Parc de la Plombardie",
		subtitle: "Beautiful city park",
	},
	{
		id: "5",
		coordinates: { latitude: 48.2971, longitude: 4.0739 },
		title: "Hôtel de Ville",
		subtitle: "City Hall",
	},
];

export default function App() {
	const handleMarkerPress = (marker) => {
		Alert.alert(marker.title, marker.subtitle, [
			{ text: "OK", style: "default" },
		]);
	};

	const MapComponent = Platform.OS === "ios" ? AppleMaps.View : GoogleMaps.View;
	// const MapComponent = GoogleMaps.View;

	return (
		<View style={styles.container}>
			<MapComponent
				style={styles.map}
				cameraPosition={TROYES_CAMERA_POSITION}
				markers={SAMPLE_MARKERS}
				onMarkerPress={(event) => {
					const marker = SAMPLE_MARKERS.find(
						(m) => m.id === event.nativeEvent.markerId,
					);
					if (marker) {
						handleMarkerPress(marker);
					}
				}}
			/>
			<StatusBar style="auto" />
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
	},
	map: {
		width: "100%",
		height: "100%",
	},
});
