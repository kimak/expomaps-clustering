import { StatusBar } from "expo-status-bar";
import { StyleSheet, View, Alert, Platform } from "react-native";
import { AppleMaps, GoogleMaps, Circle } from "expo-maps";
import { useImage } from "expo-image";
import React, { useCallback, useRef } from "react";

const TROYES_CAMERA_POSITION = {
	coordinates: { latitude: 48.2971626, longitude: 4.0746257 },
	zoom: 12,
};

const SAMPLE_MARKERS = [
	{
		id: "1",
		coordinates: { latitude: 48.2976, longitude: 4.0748 },
		title: "Cathédrale Saint-Pierre-et-Saint-Paul",
		subtitle: "Historic Gothic cathedral",
		systemImage: "heart",
		tintColor: "#000000",
	},
	{
		id: "2",
		coordinates: { latitude: 48.2965, longitude: 4.0735 },
		title: "Musée d'Art Moderne",
		subtitle: "Modern art museum",
		systemImage: "heart",
		tintColor: "#000000",
	},
	{
		id: "3",
		coordinates: { latitude: 48.2968, longitude: 4.0742 },
		title: "Place Alexandre Israël",
		subtitle: "Central town square",
		systemImage: "heart",
		tintColor: "#000000",
	},
	{
		id: "4",
		coordinates: { latitude: 48.2945, longitude: 4.0695 },
		title: "Parc de la Plombardie",
		subtitle: "Beautiful city park",
		systemImage: "heart",
		tintColor: "#000000",
	},
	{
		id: "5",
		coordinates: { latitude: 48.2971, longitude: 4.0739 },
		title: "Hôtel de Ville",
		subtitle: "City Hall",
		systemImage: "heart",
		tintColor: "#000000",
	},
];

export default function App() {
	const handleMarkerPress = (marker) => {
		Alert.alert(marker.title, marker.subtitle, [
			{ text: "OK", style: "default" },
		]);
	};
	// return null;
	//

	const image = useImage(
		//"https://cdn.prod.website-files.com/6788bb356a28c8661b7d169a/678a5fcfa3ea94a45baa9571_Wallet.png",
		"https://picsum.photos/128",
		{
			onError(error) {
				console.error(error);
			},
		},
	);

	const MapComponent = Platform.OS === "ios" ? AppleMaps.View : GoogleMaps.View;
	// const MapComponent = GoogleMaps.View;
	return (
		<View style={styles.container}>
			<MapComponent
				style={styles.map}
				cameraPosition={TROYES_CAMERA_POSITION}
				markers={SAMPLE_MARKERS}
				// markers={[
				// 	{
				// 		id: "1",
				// 		coordinates: { latitude: 48.2965, longitude: 4.0735 },
				// 		title: "Musée d'Art Moderne",
				// 		subtitle: "Modern art museum",
				// 		// icon: image,
				// 		systemImage: "heart",
				// 		tintColor: "#000000",
				// 	},
				// ]}
				// annotations={[
				// 	{
				// 		coordinates: { latitude: 48.2976, longitude: 4.0748 },
				// 		icon: image,
				// 	},
				// ]}
				onCircleClick={() => {
					alert("onCircleClick");
				}}
				onMarkerClick={(event) => {
					alert("onMarkerClick " + event);
				}}
				onMarkerPress={(event) => {
					alert("onMarkerPress event " + event);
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
