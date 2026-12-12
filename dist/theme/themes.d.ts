export declare const themes: {
    readonly light: ThemeStyle;
    readonly dark: ThemeStyle;
};
export type ThemeName = keyof typeof themes;
export type Theme = (typeof themes)[ThemeName];
export type ThemeStyle = {
    mode: "light" | "dark";
    colors: {
        background: string;
        surface: string;
        primary: string;
        secondary: string;
        tertiary: string;
        text: string;
        itemText: string;
        itemIcon: string;
        secondaryText: string;
        icon: string;
        divider: string;
        button: {
            primaryBackground: string;
            disabledBackground: string;
            activeBackground: string;
            normalBackground: string;
            borderColor: string;
            textColor: string;
            disabledBorderColor: string;
            disabledTextColor: string;
            iconColor: string;
            iconDisabledColor: string;
            outlinedTextColor: string;
            textModeTextColor: string;
            containedTextColor: string;
            outlinedBorderColor: string;
            error: string;
        };
        checkbox: {
            uncheckedColor: string;
            checkedColor: string;
            disabledColor: string;
            labelColor: string;
            borderColor: string;
        };
        modal: {
            background: string;
            border: string;
            button: {
                ignore: string;
                yes: string;
                no: string;
                text: string;
            };
        };
        input: {
            border: string;
            background: string;
            text: string;
            placeholder: string;
        };
        tab: {
            background: string;
            activeItemBackground: string;
            activeItemText: string;
            activeItemIcon: string;
            itemText: string;
            itemIcon: string;
            viewItem: string;
        };
        slider: {
            activeColor: string;
            inactiveColor: string;
            thumbColor: string;
        };
        progress: {
            activeColor: string;
            secondaryActiveColor: string;
            inactiveColor: string;
        };
        buttonSwitch: {
            colorIconOff: string;
            colorIconOn: string;
        };
        badge: {
            background: string;
            text: string;
        };
        activityIndicator: {
            color: string;
            trackColor: string;
        };
        radioButton: {
            checkedColor: string;
            uncheckedColor: string;
            disabledColor: string;
            labelColor: string;
        };
        list: {
            background: string;
            border: string;
            title: string;
            description: string;
            icon: string;
            chevron: string;
            sectionTitle: string;
        };
        textStroke: {
            strokeColor: string;
            shadowColor: string;
        };
        bottomBar: {
            background: string;
            border: string;
            activeColor: string;
            inactiveColor: string;
            indicatorBackground: string;
        };
        bottomMenu: {
            background: string;
            border: string;
            handle: string;
            backdrop: string;
            title: string;
            subtitle: string;
            itemText: string;
            itemDescription: string;
            itemIcon: string;
            destructive: string;
            cancelBackground: string;
        };
        card: {
            background: string;
            outlinedBackground: string;
            filledBackground: string;
            border: string;
            title: string;
            subtitle: string;
            content: string;
        };
        gradient: {
            colorPrimary: string[];
            colorSecondary: string[];
        };
    };
};
