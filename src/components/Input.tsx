// import React, { useMemo, useState, forwardRef } from "react";
// import {
//   View,
//   TextInput,
//   StyleSheet,
//   ViewStyle,
//   TextStyle,
//   TextInputProps,
//   Text,
//   StyleProp,
//   NativeSyntheticEvent,
//   TextInputFocusEventData,
// } from "react-native";
// import { useTheme } from "../theme/chlibTheme";

// interface InputProps extends TextInputProps {
//   containerStyle?: StyleProp<ViewStyle>;
//   inputContainerStyle?: StyleProp<ViewStyle>;
//   inputStyle?: StyleProp<TextStyle>;
//   label?: string;
//   errorText?: string;
//   leftIcon?: React.ReactNode;
//   rightIcon?: React.ReactNode;
// }

// const Input = forwardRef<TextInput, InputProps>(
//   (
//     {
//       containerStyle,
//       inputContainerStyle,
//       inputStyle,
//       label,
//       errorText,
//       onFocus,
//       onBlur,
//       leftIcon,
//       rightIcon,
//       multiline,
//       ...rest
//     },
//     ref
//   ) => {
//     const { theme } = useTheme();
//     const [isFocused, setIsFocused] = useState(false);

//     const styles = useMemo(
//       () =>
//         StyleSheet.create({
//           container: {
//             width: "100%",
//             marginBottom: 15,
//           },
//           inputContainer: {
//             flexDirection: "row",
//             alignItems: multiline ? "flex-start" : "center", // Выравнивание для multiline
//             borderWidth: 1,
//             borderRadius: 8,
//             paddingHorizontal: 10,
//             backgroundColor: theme.colors.input.background,
//             borderColor: theme.colors.input.border,
//             minHeight: multiline ? 80 : 48, // Разная высота для разных типов
//             paddingVertical: multiline ? 8 : 0,
//           },
//           inputContainerFocused: {
//             borderColor: theme.colors.primary || theme.colors.input.border,
//           },
//           inputContainerError: {
//             borderColor: theme.colors.button?.error || "red",
//           },
//           input: {
//             flex: 1,
//             fontSize: 16,
//             fontWeight: "bold",
//             color: theme.colors.input.text,
//             textAlignVertical: multiline ? "top" : "center", // Важно для Android
//             paddingVertical: 0, // Убираем дефолтные отступы
//           },
//           label: {
//             fontSize: 14,
//             color: theme.colors.text,
//             marginBottom: 6,
//             fontWeight: "500",
//           },
//           errorText: {
//             fontSize: 12,
//             color: theme.colors.button?.error || "red",
//             marginTop: 4,
//           },
//           leftIconContainer: {
//             marginRight: 8,
//             justifyContent: "center",
//             height: "100%",
//           },
//           rightIconContainer: {
//             marginLeft: 8,
//             justifyContent: "center",
//             height: "100%",
//           },
//         }),
//       [theme, multiline]
//     );

//     const handleFocus = (e: NativeSyntheticEvent<TextInputFocusEventData>) => {
//       setIsFocused(true);
//       onFocus?.(e);
//     };

//     const handleBlur = (e: NativeSyntheticEvent<TextInputFocusEventData>) => {
//       setIsFocused(false);
//       onBlur?.(e);
//     };

//     return (
//       <View style={[styles.container, containerStyle]}>
//         {label && <Text style={styles.label}>{label}</Text>}

//         <View
//           style={[
//             styles.inputContainer,
//             isFocused && styles.inputContainerFocused,
//             !!errorText && styles.inputContainerError,
//             inputContainerStyle,
//           ]}
//         >
//           {leftIcon && <View style={styles.leftIconContainer}>{leftIcon}</View>}

//           <TextInput
//             ref={ref}
//             style={[styles.input, inputStyle]}
//             placeholderTextColor={theme.colors.input.placeholder}
//             onFocus={handleFocus}
//             onBlur={handleBlur}
//             multiline={multiline}
//             {...rest}
//           />

//           {rightIcon && <View style={styles.rightIconContainer}>{rightIcon}</View>}
//         </View>

//         {errorText && <Text style={styles.errorText}>{errorText}</Text>}
//       </View>
//     );
//   }
// );

// export default Input;

import React, { useMemo, useState, forwardRef } from "react";
import {
  View,
  TextInput,
  StyleSheet,
  ViewStyle,
  TextStyle,
  TextInputProps,
  Text,
  StyleProp,
  NativeSyntheticEvent,
  TextInputFocusEventData,
} from "react-native";
import { useTheme } from "../theme/chlibTheme";

interface InputProps extends TextInputProps {
  containerStyle?: StyleProp<ViewStyle>;
  inputContainerStyle?: StyleProp<ViewStyle>;
  inputStyle?: StyleProp<TextStyle>;
  label?: string;
  errorText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const Input = forwardRef<TextInput, InputProps>(
  (
    {
      containerStyle,
      inputContainerStyle,
      inputStyle,
      label,
      errorText,
      onFocus,
      onBlur,
      leftIcon,
      rightIcon,
      multiline,
      ...rest
    },
    ref
  ) => {
    const { theme } = useTheme();
    const [isFocused, setIsFocused] = useState(false);

    const styles = useMemo(
      () =>
        StyleSheet.create({
          container: {
            width: "100%",
            marginBottom: 15,
          },
          inputContainer: {
            flexDirection: "row",
            alignItems: multiline ? "flex-start" : "center", // Выравнивание для multiline
            borderWidth: 1,
            borderRadius: 8,
            paddingHorizontal: 10,
            backgroundColor: theme.colors.input.background,
            borderColor: theme.colors.input.border,
            minHeight: multiline ? 80 : 48, // Разная высота для разных типов
            paddingVertical: multiline ? 8 : 0,
          },
          inputContainerFocused: {
            borderColor: theme.colors.primary || theme.colors.input.border,
          },
          inputContainerError: {
            borderColor: theme.colors.button?.error || "red",
          },
          input: {
            flex: 1,
            fontSize: 16,
            fontWeight: "bold",
            color: theme.colors.input.text,
            textAlignVertical: multiline ? "top" : "center", // Важно для Android
            paddingVertical: 0, // Убираем дефолтные отступы
          },
          label: {
            fontSize: 14,
            color: theme.colors.text,
            marginBottom: 6,
            fontWeight: "500",
          },
          errorText: {
            fontSize: 12,
            color: theme.colors.button?.error || "red",
            marginTop: 4,
          },
          leftIconContainer: {
            marginRight: 8,
            justifyContent: "center",
            height: "100%",
          },
          rightIconContainer: {
            marginLeft: 8,
            justifyContent: "center",
            height: "100%",
          },
        }),
      [theme, multiline]
    );

    const handleFocus = (e: NativeSyntheticEvent<TextInputFocusEventData>) => {
      setIsFocused(true);
      onFocus?.(e);
    };

    const handleBlur = (e: NativeSyntheticEvent<TextInputFocusEventData>) => {
      setIsFocused(false);
      onBlur?.(e);
    };

    return (
      <View style={[styles.container, containerStyle]}>
        {label && <Text style={styles.label}>{label}</Text>}

        <View
          style={[
            styles.inputContainer,
            isFocused && styles.inputContainerFocused,
            !!errorText && styles.inputContainerError,
            inputContainerStyle,
          ]}
        >
          {leftIcon && <View style={styles.leftIconContainer}>{leftIcon}</View>}

          <TextInput
            ref={ref}
            style={[styles.input, inputStyle]}
            placeholderTextColor={theme.colors.input.placeholder}
            onFocus={handleFocus}
            onBlur={handleBlur}
            multiline={multiline}
            {...rest}
          />

          {rightIcon && <View style={styles.rightIconContainer}>{rightIcon}</View>}
        </View>

        {errorText && <Text style={styles.errorText}>{errorText}</Text>}
      </View>
    );
  }
);

export default Input;
