import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import Section from "../../layout/Section";
import Container from "../../layout/Container";
import { Colors } from "../../theme/colors";
import { Typography } from "../../theme/typography";

import PayrollAccuracyImage from "../../assets/Payroll Accuracy.png";

const STATS = [
    { value: "Accurate", label: "Tax compliance" },
    { value: "Fast", label: "Payroll processing" },
];

const ErrorReductionSection: React.FC = () => {
    return (
        <Section background={Colors.background} paddingVertical={80} id="benefits">
            <Container>
                <View style={styles.row}>
                    {/* Left image */}
                    <View style={styles.imageCol}>
                        <Image 
                            source={{ uri: PayrollAccuracyImage }} 
                            style={styles.payrollImage} 
                            resizeMode="contain" 
                        />
                    </View>

                    {/* Right text */}
                    <View style={styles.textCol}>
                        <Text style={styles.heading}>
                            Improved Payroll Accuracy
                        </Text>
                        <Text style={styles.desc}>
                            Manual data entry is the leading cause of payroll discrepancies. Our automated engine syncs directly with attendance and leave records to ensure precision every single month.
                        </Text>

                        <View style={styles.statsRow}>
                            {STATS.map((stat, i) => (
                                <View key={i} style={styles.statCard}>
                                    <Text style={styles.statValue}>{stat.value}</Text>
                                    <Text style={styles.statLabel}>{stat.label}</Text>
                                </View>
                            ))}
                        </View>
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
    imageCol: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    payrollImage: {
        width: "100%",
        maxWidth: 500,
        height: 380,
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
        marginBottom: 32,
        lineHeight: 26,
    },
    statsRow: {
        flexDirection: "row",
        gap: 20,
    },
    statCard: {
        flex: 1,
        borderWidth: 1,
        borderColor: Colors.muted,
        borderRadius: 12,
        padding: 20,
        borderLeftWidth: 3,
        borderLeftColor: Colors.primary,
    },
    statValue: {
        ...Typography.h3,
        color: Colors.primaryDark,
        fontSize: 28,
        fontWeight: "800",
        marginBottom: 4,
    },
    statLabel: {
        ...Typography.caption,
        color: Colors.textMuted,
        fontSize: 11,
        letterSpacing: 1.5,
    },
});

export default ErrorReductionSection;
