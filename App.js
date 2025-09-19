import { StatusBar } from "expo-status-bar";
import { StyleSheet, View, Alert, Platform } from "react-native";
import { AppleMaps, GoogleMaps } from "expo-maps";
import React, { useState, useEffect, useMemo, useCallback } from "react";
import Supercluster from "react-native-clusterer";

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
		tintColor: "#FF0000",
	},
	{
		id: "2",
		coordinates: { latitude: 48.2965, longitude: 4.0735 },
		title: "Musée d'Art Moderne",
		subtitle: "Modern art museum",
		systemImage: "heart",
		tintColor: "#FF0000",
	},
	{
		id: "3",
		coordinates: { latitude: 48.2968, longitude: 4.0742 },
		title: "Place Alexandre Israël",
		subtitle: "Central town square",
		systemImage: "heart",
		tintColor: "#FF0000",
	},
	{
		id: "4",
		coordinates: { latitude: 48.2945, longitude: 4.0695 },
		title: "Parc de la Plombardie",
		subtitle: "Beautiful city park",
		systemImage: "heart",
		tintColor: "#FF0000",
	},
	{
		id: "5",
		coordinates: { latitude: 48.2971, longitude: 4.0739 },
		title: "Hôtel de Ville",
		subtitle: "City Hall",
		systemImage: "heart",
		tintColor: "#FF0000",
	},
	{
		id: "6",
		coordinates: { latitude: 48.298, longitude: 4.0745 },
		title: "Restaurant Le Valentino",
		subtitle: "Fine dining restaurant",
		systemImage: "fork.knife",
		tintColor: "#00FF00",
	},
	{
		id: "7",
		coordinates: { latitude: 48.2962, longitude: 4.074 },
		title: "Café Central",
		subtitle: "Local coffee shop",
		systemImage: "cup.and.saucer",
		tintColor: "#8B4513",
	},
	{
		id: "8",
		coordinates: { latitude: 48.2955, longitude: 4.072 },
		title: "Pharmacie du Centre",
		subtitle: "Pharmacy",
		systemImage: "cross.case",
		tintColor: "#0000FF",
	},
	{
		id: "9",
		coordinates: { latitude: 48.2985, longitude: 4.075 },
		title: "Librairie Ancienne",
		subtitle: "Historic bookstore",
		systemImage: "book",
		tintColor: "#800080",
	},
	{
		id: "10",
		coordinates: { latitude: 48.295, longitude: 4.073 },
		title: "Boulangerie Moderne",
		subtitle: "Modern bakery",
		systemImage: "birthday.cake",
		tintColor: "#FFA500",
	},
	{
		id: "11",
		coordinates: { latitude: 48.2975, longitude: 4.076 },
		title: "Parking Centre Ville",
		subtitle: "City center parking",
		systemImage: "car",
		tintColor: "#808080",
	},
	{
		id: "12",
		coordinates: { latitude: 48.294, longitude: 4.071 },
		title: "École Primaire",
		subtitle: "Elementary school",
		systemImage: "graduationcap",
		tintColor: "#FFD700",
	},
];

export default function App() {
	const [zoom, setZoom] = useState(12);
	const [displayedMarkers, setDisplayedMarkers] = useState(SAMPLE_MARKERS);

	// Initialize Supercluster
	const supercluster = useMemo(() => {
		const cluster = new Supercluster({
			radius: 60,
			maxZoom: 16,
			minPoints: 2,
		});

		const points = SAMPLE_MARKERS.map((marker) => ({
			type: "Feature",
			properties: {
				cluster: false,
				markerId: marker.id,
				...marker,
			},
			geometry: {
				type: "Point",
				coordinates: [
					marker.coordinates.longitude,
					marker.coordinates.latitude,
				],
			},
		}));

		cluster.load(points);
		return cluster;
	}, []);

	const updateMarkersBasedOnZoomLevel = useCallback(
		(zoomLevel) => {
			// Define visible bounds (roughly around Troyes)
			const bounds = [4.0, 48.25, 4.12, 48.35]; // [west, south, east, north]
			const clusters = supercluster.getClusters(bounds, Math.floor(zoomLevel));

			const markers = clusters.map((cluster) => {
				const [longitude, latitude] = cluster.geometry.coordinates;

				if (cluster.properties.cluster) {
					return {
						id: `cluster_${cluster.properties.cluster_id}`,
						coordinates: { latitude, longitude },
						title: `${cluster.properties.point_count} locations`,
						subtitle: "Tap to zoom in",
						systemImage: "location",
						tintColor: "#FF6B35",
						isCluster: true,
						pointCount: cluster.properties.point_count,
						clusterId: cluster.properties.cluster_id,
					};
				} else {
					return {
						id: cluster.properties.markerId,
						coordinates: { latitude, longitude },
						title: cluster.properties.title,
						subtitle: cluster.properties.subtitle,
						systemImage: cluster.properties.systemImage,
						tintColor: cluster.properties.tintColor,
						isCluster: false,
					};
				}
			});

			setDisplayedMarkers(markers);
		},
		[supercluster],
	);

	// Update markers based on zoom level
	useEffect(
		() => updateMarkersBasedOnZoomLevel(zoom),
		[zoom, updateMarkersBasedOnZoomLevel],
	);

	const handleCameraMove = (event) => {
		// const newZoom = event.nativeEvent.zoom || event.nativeEvent.cameraPosition?.zoom;
		const newZoom = event.zoom;
		if (newZoom && Math.abs(newZoom - zoom) > 0.1) {
			// setZoom(newZoom);
			updateMarkersBasedOnZoomLevel(newZoom);
		}
	};

	const handleMarkerPress = (event) => {
		const markerId = event.id;
		console.log("event.id", event);
		const marker = displayedMarkers.find((m) => m.id === markerId);
		console.log("marker ", marker);
		if (!marker) return;

		if (marker.isCluster) {
			// Zoom in on cluster
			const newZoom = Math.min(zoom + 3, 18);
			setZoom(newZoom);

			Alert.alert(
				"Cluster",
				`This cluster contains ${marker.pointCount} locations. Zooming in...`,
				[{ text: "OK", style: "default" }],
			);
		} else {
			// Show marker info
			Alert.alert(marker.title, marker.subtitle, [
				{ text: "OK", style: "default" },
			]);
		}
	};

	const MapComponent = Platform.OS === "ios" ? AppleMaps.View : GoogleMaps.View;

	return (
		<View style={styles.container}>
			<MapComponent
				style={styles.map}
				cameraPosition={{
					...TROYES_CAMERA_POSITION,
					zoom: zoom,
				}}
				markers={displayedMarkers}
				onMarkerPress={handleMarkerPress}
				onMapClick={handleMarkerPress}
				onCameraMove={handleCameraMove}
				properties={{ pointsOfInterest: { including: [] } }}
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
	controls: {
		position: "absolute",
		right: 20,
		top: 100,
		gap: 10,
	},
	button: {
		backgroundColor: "white",
		width: 50,
		height: 50,
		borderRadius: 25,
		justifyContent: "center",
		alignItems: "center",
		shadowColor: "#000",
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.25,
		shadowRadius: 3.84,
		elevation: 5,
	},
	buttonText: {
		fontSize: 20,
		fontWeight: "bold",
		color: "#333",
	},
});
