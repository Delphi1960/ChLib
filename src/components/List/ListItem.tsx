import React from 'react';
import { View, Text, StyleSheet, TextStyle } from 'react-native';
import Icon from '../Icon';

export interface ListItemProps {
    title: string;
    leftIcon?: string;
    leftIconSize?: number;
    leftIconColor?: string;
    leftIconStyle?: TextStyle;
    titleStyle?: TextStyle;
}

export default function ListItem({ title, leftIcon, leftIconSize, leftIconColor, leftIconStyle, titleStyle }: ListItemProps) {
    return (
        <View style={styles.container}>
            {leftIcon && <View style={styles.iconContainer}>
                <Icon name={leftIcon} size={leftIconSize} color={leftIconColor} style={leftIconStyle} />
            </View>}
            <Text style={titleStyle}>{title}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        justifyContent: "flex-start",
        alignItems: "center",
    },
    iconContainer: {
        marginRight: 5,
    }
});