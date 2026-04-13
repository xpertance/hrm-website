import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import Section from "../../layout/Section";
import Container from "../../layout/Container";
import { Colors } from "../../theme/colors";
import { Typography } from "../../theme/typography";

import PreviewScreen1 from "../../assets/PreviewScreen1.svg";
import PreviewScreen2 from "../../assets/PreviewScreen2.svg";
import PreviewScreen3 from "../../assets/PreviewScreen3.svg";

const ProductScreenshotSection: React.FC = () => {
    return (
        <Section background={Colors.background} paddingVertical={80} id="preview">
            <Container>
                <Text style={styles.heading}>Platform Preview</Text>
                <View style={styles.grid}>
                    <View style={styles.screenshotCard}>
                        <Image source={{ uri: PreviewScreen1 }} style={styles.screenshotImage} resizeMode="cover" />
                    </View>
                    <View style={styles.screenshotCard}>
                        <Image source={{ uri: PreviewScreen2 }} style={styles.screenshotImage} resizeMode="cover" />
                    </View>
                    <View style={styles.screenshotCard}>
                        <Image source={{ uri: PreviewScreen3 }} style={styles.screenshotImage} resizeMode="cover" />
                    </View>
                </View>
            </Container>
        </Section>
    );
};

const styles = StyleSheet.create({
    heading: {
        ...Typography.h2,
        color: Colors.primaryDark,
        fontSize: 32,
        marginBottom: 40,
        textAlign: "center",
    },
    grid: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 24,
        justifyContent: "center",
        alignItems: "flex-start",
    },
    screenshotCard: {
        flex: 1,
        minWidth: 320,
        aspectRatio: 1440 / 680, // Mathematically crops out the top/bottom empty viewBox padded area
        backgroundColor: Colors.section,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.border,
        overflow: "hidden",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 5,
    },
    screenshotImage: {
        width: "100%",
        height: "100%", // Covers the card
    },
});

export default ProductScreenshotSection;
