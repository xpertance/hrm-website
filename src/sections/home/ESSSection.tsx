import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import Section from "../../layout/Section";
import Container from "../../layout/Container";
import { Colors } from "../../theme/colors";
import { Typography } from "../../theme/typography";

import ESSPortalImage from "../../assets/ESS Portal.png";

const BULLETS = [
    "Download payslips in one click",
    "Seamless leave application workflow",
    "Mobile-friendly interface",
];

const ESSSection: React.FC = () => {
    return (
        <Section background={Colors.section} paddingVertical={80}>
            <Container>
                <View style={styles.row}>
                    {/* Left text */}
                    <View style={styles.textCol}>
                        <Text style={styles.heading}>
                            Employee Self-Service (ESS){"\n"}Portal
                        </Text>
                        <Text style={styles.desc}>
                            Empower your workforce with our intuitive ESS portal. Employees can view payslips, request leave, update personal details, and track their performance without HR intervention.
                        </Text>
                        <View style={styles.bullets}>
                            {BULLETS.map((item, i) => (
                                <View key={i} style={styles.bulletRow}>
                                    <Text style={styles.checkIcon}>✓</Text>
                                    <Text style={styles.bulletText}>{item}</Text>
                                </View>
                            ))}
                        </View>
                    </View>

                    {/* Right image */}
                    <View style={styles.imageCol}>
                        <Image
                            source={{ uri: ESSPortalImage }}
                            style={styles.essImage}
                            resizeMode="contain"
                        />
                    </View>
                </View>
            </Container>
        </Section>
    );
};

const styles = StyleSheet.create({
    row: {
        flexDirection: "row",
        alignItems: "center",
        gap: 60,
    },
    textCol: {
        flex: 1,
        maxWidth: 480,
    },
    heading: {
        ...Typography.h2,
        color: Colors.primaryDark,
        fontSize: 32,
        lineHeight: 42,
        marginBottom: 16,
    },
    desc: {
        ...Typography.body,
        color: Colors.textMuted,
        marginBottom: 28,
        lineHeight: 26,
    },
    bullets: {
        gap: 14,
    },
    bulletRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },
    checkIcon: {
        color: Colors.primary,
        fontWeight: "600",
        fontSize: 16,
    },
    bulletText: {
        ...Typography.body,
        color: Colors.primaryDark,
        fontWeight: "500",
        fontSize: 15,
    },
    imageCol: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    essImage: {
        width: "100%",
        maxWidth: 500,
        height: 380,
    },
});

export default ESSSection;
