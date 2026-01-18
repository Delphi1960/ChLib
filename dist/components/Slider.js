// import React, { useEffect, useMemo, useRef, useState } from "react";
// import {
//   View,
//   Text,
//   StyleSheet,
//   PanResponder,
//   LayoutChangeEvent,
//   StyleProp,
//   ViewStyle,
//   TextStyle,
//   Pressable,
// } from "react-native";
// import { useTheme } from "../theme/chlibTheme";
// interface SliderProps {
//   min?: number;
//   max?: number;
//   step?: number;
//   value?: number;
//   /** Форматтер значения */
//   formatValue?: (progress: number) => string;
//   /** Форматтер шкалы */
//   formatScale?: (progress: number) => string;
//   onChange?: (val: number) => void;
//   onChangeEnd?: (val: number) => void;
//   onStart?: (val: number) => void;
//   onFinish?: (val: number) => void;
//   showCurrentValue?: boolean;
//   /** Показывать шкалу делений */
//   showScale?: boolean;
//   /** Количество делений шкалы */
//   tickCount?: number;
//   /** Стили контейнера */
//   style?: StyleProp<ViewStyle>;
//   /** Стили текста значения */
//   valueTextStyle?: StyleProp<TextStyle>;
//   /** Цвет активной части трека */
//   activeColor?: string;
//   /** Цвет неактивной части трека */
//   inactiveColor?: string;
//   /** Цвет ползунка */
//   thumbColor?: string;
//   thumbSize?: number;
//   trackHeight?: number;
// }
// export default function Slider({
//   min = 0,
//   max = 100,
//   step = 1,
//   value = 0,
//   formatValue,
//   formatScale,
//   onChange,
//   onChangeEnd,
//   onStart,
//   onFinish,
//   activeColor,
//   inactiveColor,
//   thumbColor,
//   thumbSize = 20,
//   showCurrentValue = false,
//   showScale = false,
//   tickCount = 5,
//   valueTextStyle,
//   style,
//   trackHeight = 4,
// }: SliderProps) {
//   const { theme } = useTheme();
//   const [sliderWidth, setSliderWidth] = useState(0);
//   const [internalValue, setInternalValue] = useState(value);
//   const trackX = useRef(0);
//   // Синхронизация при изменении value извне
//   useEffect(() => {
//     if (Number.isFinite(value)) {
//       setInternalValue(value);
//     }
//   }, [value]);
//   const sliderActiveColor = activeColor || theme.colors.slider.activeColor;
//   const sliderInactiveColor = inactiveColor || theme.colors.slider.inactiveColor;
//   const sliderThumbColor = thumbColor || theme.colors.slider.thumbColor;
//   // Процент заполнения
//   const percent = useMemo(() => {
//     const range = max - min;
//     if (range <= 0) {
//       return 0;
//     }
//     return Math.min(Math.max((internalValue - min) / range, 0), 1);
//   }, [internalValue, min, max]);
//   // Центр ползунка (не зависит от его размера)
//   const thumbCenter = sliderWidth > 0 && Number.isFinite(percent) ? percent * sliderWidth : 0;
//   // Сдвигаем ползунок так, чтобы центр совпадал с thumbCenter
//   const thumbLeft = thumbCenter - thumbSize / 2;
//   // Обновляем ширину трека
//   const handleLayout = (e: LayoutChangeEvent) => {
//     setSliderWidth(e.nativeEvent.layout.width);
//     e.target.measure?.((_x: number, _y: number, _w: number, _h: number, pageX: number) => {
//       trackX.current = pageX;
//     });
//   };
//   // Обновляем значение из позиции (работаем через центр ползунка)
//   const updateValueFromPosition = (pos: number) => {
//     const clampedPos = Math.max(0, Math.min(pos, sliderWidth));
//     const range = max - min;
//     const raw = ((clampedPos / sliderWidth) * range) / step;
//     const newValue = Math.round(raw) * step + min;
//     const clampedValue = Math.max(min, Math.min(newValue, max));
//     setInternalValue(clampedValue);
//     onChange?.(clampedValue);
//     return clampedValue;
//   };
//   const panResponder = useMemo(
//     () =>
//       PanResponder.create({
//         onStartShouldSetPanResponder: () => true,
//         onPanResponderGrant: (e) => {
//           const centerX = e.nativeEvent.pageX - trackX.current;
//           const startValue = updateValueFromPosition(centerX);
//           onStart?.(startValue);
//         },
//         onPanResponderMove: (e) => {
//           const centerX = e.nativeEvent.pageX - trackX.current;
//           updateValueFromPosition(centerX);
//         },
//         onPanResponderRelease: () => {
//           onFinish?.(internalValue);
//           onChangeEnd?.(internalValue);
//         },
//       }),
//     [internalValue, sliderWidth, min, max, step]
//   );
//   // Формируем массив делений шкалы
//   const ticks = useMemo(() => {
//     const arr: number[] = [];
//     const range = max - min;
//     if (showScale && range > 0) {
//       if (tickCount > 1) {
//         for (let i = 0; i < tickCount; i++) {
//           const t = min + (i * range) / (tickCount - 1);
//           arr.push(t);
//         }
//       } else {
//         arr.push(min);
//       }
//     }
//     return arr;
//   }, [min, max, tickCount, showScale]);
//   const styles = StyleSheet.create({
//     container: {
//       flexDirection: "column",
//       alignItems: "center",
//     },
//     trackContainer: {
//       width: "100%",
//       height: 30,
//       justifyContent: "center",
//     },
//     track: {
//       position: "absolute",
//       height: trackHeight,
//       width: "100%",
//       borderRadius: 2,
//     },
//     trackFill: {
//       position: "absolute",
//       height: trackHeight,
//       borderRadius: 4,
//     },
//     thumb: {
//       position: "absolute",
//       elevation: 6,
//     },
//     valueContainer: {
//       marginTop: showScale ? 15 : -5,
//     },
//     value: {
//       fontSize: 16,
//       fontWeight: "600",
//     },
//     scaleText: {
//       fontSize: 12,
//       fontWeight: "bold",
//     },
//     scaleAbsoluteContainer: {
//       position: "absolute",
//       left: 0,
//       right: 0,
//       top: 0,
//       height: 40,
//     },
//     scaleItemAbsolute: {
//       position: "absolute",
//       alignItems: "center",
//     },
//     tickCentered: {
//       width: 2,
//       height: 15,
//       marginBottom: 10,
//       marginTop: 2,
//     },
//   });
//   return (
//     <View style={[styles.container, style]}>
//       <Pressable
//         style={styles.trackContainer}
//         onLayout={handleLayout}
//         onPress={(e: any) => {
//           const pos = e.nativeEvent.locationX;
//           const newValue = updateValueFromPosition(pos);
//           onStart?.(newValue);
//           onFinish?.(newValue);
//         }}
//       >
//         {/* основной трек */}
//         <View style={[styles.track, { width: sliderWidth, backgroundColor: sliderInactiveColor }]} />
//         {/* заполненная часть */}
//         <View style={[styles.trackFill, { width: thumbCenter, backgroundColor: sliderActiveColor }]} />
//         {/* шкала делений */}
//         {showScale && sliderWidth > 0 && (
//           <View style={styles.scaleAbsoluteContainer}>
//             {ticks.map((tick: number, i: number) => {
//               const pos = ((tick - min) / (max - min)) * sliderWidth;
//               const LABEL_CONTAINER_WIDTH = 50;
//               return (
//                 <View
//                   key={i}
//                   style={[
//                     styles.scaleItemAbsolute,
//                     {
//                       width: LABEL_CONTAINER_WIDTH,
//                       left: pos - LABEL_CONTAINER_WIDTH / 2,
//                     },
//                   ]}
//                 >
//                   <View style={[styles.tickCentered, { backgroundColor: theme.colors.text }]} />
//                   <Text style={[styles.scaleText, { color: theme.colors.text }]}>
//                     {formatScale ? formatScale(tick) : tick.toFixed(1)}
//                   </Text>
//                 </View>
//               );
//             })}
//           </View>
//         )}
//         {/* ползунок */}
//         <View
//           style={[
//             styles.thumb,
//             {
//               left: thumbLeft,
//               width: thumbSize,
//               height: thumbSize,
//               borderRadius: thumbSize / 2,
//               backgroundColor: sliderThumbColor,
//             },
//           ]}
//           {...panResponder.panHandlers}
//         />
//       </Pressable>
//       {/* отображение текущего значения */}
//       {showCurrentValue && (
//         <View style={styles.valueContainer}>
//           <Text style={[styles.value, { color: theme.colors.text }, valueTextStyle]}>
//             {formatValue ? `${formatValue(internalValue)} — ${formatValue(max)}` : internalValue.toFixed(1)}
//           </Text>
//         </View>
//       )}
//     </View>
//   );
// }
import React, { useEffect, useMemo, useRef, useState } from "react";
import { View, Text, StyleSheet, PanResponder, Pressable, } from "react-native";
import { useTheme } from "../theme/chlibTheme";
export default function Slider({ min = 0, max = 100, step = 1, value = 0, formatValue, formatScale, onChange, onChangeEnd, onStart, onFinish, activeColor, inactiveColor, thumbColor, thumbSize = 20, showCurrentValue = false, showScale = false, tickCount = 5, valueTextStyle, style, trackHeight = 4, }) {
    const { theme } = useTheme();
    const [sliderWidth, setSliderWidth] = useState(0);
    const [internalValue, setInternalValue] = useState(value);
    const trackX = useRef(0);
    useEffect(() => {
        if (Number.isFinite(value)) {
            setInternalValue(value);
        }
    }, [value]);
    const sliderActiveColor = activeColor || theme.colors.slider.activeColor;
    const sliderInactiveColor = inactiveColor || theme.colors.slider.inactiveColor;
    const sliderThumbColor = thumbColor || theme.colors.slider.thumbColor;
    const percent = useMemo(() => {
        const range = max - min;
        if (range <= 0) {
            return 0;
        }
        return Math.min(Math.max((internalValue - min) / range, 0), 1);
    }, [internalValue, min, max]);
    const thumbCenter = sliderWidth > 0 && Number.isFinite(percent) ? percent * sliderWidth : 0;
    const thumbLeft = thumbCenter - thumbSize / 2;
    const handleLayout = (e) => {
        setSliderWidth(e.nativeEvent.layout.width);
        e.target.measure?.((_x, _y, _w, _h, pageX) => {
            trackX.current = pageX;
        });
    };
    const updateValueFromPosition = (pos) => {
        const clampedPos = Math.max(0, Math.min(pos, sliderWidth));
        const range = max - min;
        const raw = ((clampedPos / sliderWidth) * range) / step;
        const newValue = Math.round(raw) * step + min;
        const clampedValue = Math.max(min, Math.min(newValue, max));
        setInternalValue(clampedValue);
        onChange?.(clampedValue);
        return clampedValue;
    };
    const panResponder = useMemo(() => PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onPanResponderGrant: (e) => {
            const centerX = e.nativeEvent.pageX - trackX.current;
            const startValue = updateValueFromPosition(centerX);
            onStart?.(startValue);
        },
        onPanResponderMove: (e) => {
            const centerX = e.nativeEvent.pageX - trackX.current;
            updateValueFromPosition(centerX);
        },
        onPanResponderRelease: () => {
            onFinish?.(internalValue);
            onChangeEnd?.(internalValue); // Тут всё ок
        },
    }), [internalValue, sliderWidth, min, max, step]);
    const ticks = useMemo(() => {
        const arr = [];
        const range = max - min;
        if (showScale && range > 0) {
            if (tickCount > 1) {
                for (let i = 0; i < tickCount; i++) {
                    const t = min + (i * range) / (tickCount - 1);
                    arr.push(t);
                }
            }
            else {
                arr.push(min);
            }
        }
        return arr;
    }, [min, max, tickCount, showScale]);
    const styles = StyleSheet.create({
        container: {
            flexDirection: "column",
            alignItems: "center",
        },
        trackContainer: {
            width: "100%",
            height: 30,
            justifyContent: "center",
        },
        track: {
            position: "absolute",
            height: trackHeight,
            width: "100%",
            borderRadius: 2,
        },
        trackFill: {
            position: "absolute",
            height: trackHeight,
            borderRadius: 4,
        },
        thumb: {
            position: "absolute",
            elevation: 6,
        },
        valueContainer: {
            marginTop: showScale ? 15 : -5,
        },
        value: {
            fontSize: 16,
            fontWeight: "600",
        },
        scaleText: {
            fontSize: 12,
            fontWeight: "bold",
        },
        scaleAbsoluteContainer: {
            position: "absolute",
            left: 0,
            right: 0,
            top: 0,
            height: 40,
        },
        scaleItemAbsolute: {
            position: "absolute",
            alignItems: "center",
        },
        tickCentered: {
            width: 2,
            height: 15,
            marginBottom: 10,
            marginTop: 2,
        },
    });
    return (<View style={[styles.container, style]}>
      <Pressable style={styles.trackContainer} onLayout={handleLayout} onPress={(e) => {
            const pos = e.nativeEvent.locationX;
            const newValue = updateValueFromPosition(pos);
            onStart?.(newValue);
            onFinish?.(newValue);
            // ВОТ ЗДЕСЬ БЫЛО ПУСТО
            onChangeEnd?.(newValue);
        }}>
        <View style={[styles.track, { width: sliderWidth, backgroundColor: sliderInactiveColor }]}/>
        <View style={[styles.trackFill, { width: thumbCenter, backgroundColor: sliderActiveColor }]}/>

        {showScale && sliderWidth > 0 && (<View style={styles.scaleAbsoluteContainer}>
            {ticks.map((tick, i) => {
                const pos = ((tick - min) / (max - min)) * sliderWidth;
                const LABEL_CONTAINER_WIDTH = 50;
                return (<View key={i} style={[
                        styles.scaleItemAbsolute,
                        {
                            width: LABEL_CONTAINER_WIDTH,
                            left: pos - LABEL_CONTAINER_WIDTH / 2,
                        },
                    ]}>
                  <View style={[styles.tickCentered, { backgroundColor: theme.colors.text }]}/>
                  <Text style={[styles.scaleText, { color: theme.colors.text }]}>
                    {formatScale ? formatScale(tick) : tick.toFixed(1)}
                  </Text>
                </View>);
            })}
          </View>)}

        <View style={[
            styles.thumb,
            {
                left: thumbLeft,
                width: thumbSize,
                height: thumbSize,
                borderRadius: thumbSize / 2,
                backgroundColor: sliderThumbColor,
            },
        ]} {...panResponder.panHandlers}/>
      </Pressable>

      {showCurrentValue && (<View style={styles.valueContainer}>
          <Text style={[styles.value, { color: theme.colors.text }, valueTextStyle]}>
            {formatValue ? `${formatValue(internalValue)} — ${formatValue(max)}` : internalValue.toFixed(1)}
          </Text>
        </View>)}
    </View>);
}
