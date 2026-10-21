import React from 'react';
import {
    Image,
    ImageProps,
    StyleProp,
    StyleSheet,
    View,
    ViewStyle,
} from 'react-native';

type Props = Omit<ImageProps, 'children' | 'style'> & {
    children?: React.ReactNode;
    style?: StyleProp<ViewStyle>;
};

export default function ImageBackground({
    children,
    style,
    resizeMode = 'cover',
    ...imageProps
}: Props): React.JSX.Element {
    return (
        <View style={style}>
            <Image
                {...imageProps}
                resizeMode={resizeMode}
                style={[
                    StyleSheet.absoluteFill,
                    { width: '100%', height: '100%' },
                ]}
            />
            {children}
        </View>
    );
}