import React, { useMemo, useState } from 'react';
import BrowserOnly from '@docusaurus/BrowserOnly';
import { useColorMode } from '@docusaurus/theme-common';
import { ProgressBar, ThemeProvider } from 'cherrylib-react-native';
import LivePreview from './LivePreview';
import gothikSlider from '../assets/gothikSlider.png';
import diagonalStripes from '../assets/diagonal-stripes.jpg';

type ProgressMode = 'bar' | 'circle';

const COLOR_PRESETS: Array<{ label: string; value: string | undefined; swatch: string }> = [
    { label: 'По теме', value: undefined, swatch: 'linear-gradient(135deg, #6366f1, #ec4899)' },
    { label: 'Вишнёвый', value: '#d6336c', swatch: '#d6336c' },
    { label: 'Изумрудный', value: '#10b981', swatch: '#10b981' },
    { label: 'Синий', value: '#3b82f6', swatch: '#3b82f6' },
    { label: 'Янтарный', value: '#f59e0b', swatch: '#f59e0b' },
];

function ProgressBarPlayground() {
    const { colorMode } = useColorMode();
    const [mode, setMode] = useState<ProgressMode>('bar');
    const [value, setValue] = useState(0.65);
    const [barHeight, setBarHeight] = useState(14);
    const [barFillHeight, setBarFillHeight] = useState(14);
    const [circleSize, setCircleSize] = useState(96);
    const [circleStroke, setCircleStroke] = useState(10);
    const [showValue, setShowValue] = useState(true);
    const [activeColor, setActiveColor] = useState<string | undefined>(undefined);

    const height = mode === 'circle' ? circleSize : barHeight;
    const fillHeight = mode === 'circle' ? circleStroke : Math.min(barFillHeight, barHeight);

    const codeSnippet = useMemo(() => {
        const props: string[] = [];
        if (mode !== 'bar') props.push(`mode="${mode}"`);
        props.push(`value={${Number(value.toFixed(2))}}`);
        props.push(`height={${height}}`);
        if (fillHeight !== height) props.push(`fillHeight={${fillHeight}}`);
        if (activeColor) props.push(`activeColor="${activeColor}"`);
        if (showValue) props.push('showValue');

        return `<ProgressBar\n  ${props.join('\n  ')}\n/>`;
    }, [mode, value, height, fillHeight, activeColor, showValue]);

    return (
        <ThemeProvider initialTheme={colorMode}>
            <div
                style={{
                    border: '1px solid var(--ifm-color-emphasis-300)',
                    borderRadius: 12,
                    overflow: 'hidden',
                    marginBottom: 24,
                    background: 'var(--ifm-background-surface-color)',
                }}
            >
                {/* Область превью */}
                <div
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        minHeight: 160,
                        padding: '28px 24px',
                        borderBottom: '1px solid var(--ifm-color-emphasis-200)',
                    }}
                >
                    <div
                        style={{
                            width: mode === 'bar' ? '100%' : 'auto',
                            maxWidth: 420,
                            display: 'flex',
                            justifyContent: 'center',
                        }}
                    >
                        <ProgressBar
                            mode={mode}
                            value={value}
                            height={height}
                            fillHeight={fillHeight}
                            activeColor={activeColor}
                            showValue={showValue}
                        />
                    </div>
                </div>

                {/* Панель управления */}
                <div
                    style={{
                        padding: '16px 20px',
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                        gap: 16,
                        borderBottom: '1px solid var(--ifm-color-emphasis-200)',
                    }}
                >
                    {/* Режим */}
                    <div>
                        <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 6, opacity: 0.75 }}>
                            Режим (mode)
                        </div>
                        <div style={{ display: 'inline-flex', gap: 6 }}>
                            {(['bar', 'circle'] as const).map((item) => {
                                const active = mode === item;
                                return (
                                    <button
                                        key={item}
                                        type="button"
                                        onClick={() => setMode(item)}
                                        style={{
                                            padding: '6px 14px',
                                            borderRadius: 8,
                                            border: '1px solid var(--ifm-color-emphasis-300)',
                                            background: active ? 'var(--ifm-color-primary)' : 'transparent',
                                            color: active ? '#fff' : 'inherit',
                                            fontWeight: 600,
                                            fontSize: 13,
                                            cursor: 'pointer',
                                        }}
                                    >
                                        {item}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Прогресс */}
                    <div>
                        <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 6, opacity: 0.75 }}>
                            Значение (value): {Math.round(value * 100)}%
                        </label>
                        <input
                            type="range"
                            min={0}
                            max={1}
                            step={0.01}
                            value={value}
                            onChange={(e) => setValue(parseFloat(e.target.value))}
                            style={{ width: '100%', cursor: 'pointer' }}
                        />
                    </div>

                    {/* Высота / Диаметр */}
                    <div>
                        <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 6, opacity: 0.75 }}>
                            {mode === 'circle' ? `Диаметр (height): ${circleSize}px` : `Высота (height): ${barHeight}px`}
                        </label>
                        {mode === 'circle' ? (
                            <input
                                type="range"
                                min={48}
                                max={140}
                                step={2}
                                value={circleSize}
                                onChange={(e) => setCircleSize(parseInt(e.target.value, 10))}
                                style={{ width: '100%', cursor: 'pointer' }}
                            />
                        ) : (
                            <input
                                type="range"
                                min={6}
                                max={32}
                                step={1}
                                value={barHeight}
                                onChange={(e) => {
                                    const next = parseInt(e.target.value, 10);
                                    setBarHeight(next);
                                    if (barFillHeight > next) setBarFillHeight(next);
                                }}
                                style={{ width: '100%', cursor: 'pointer' }}
                            />
                        )}
                    </div>

                    {/* Толщина заливки / кольца */}
                    <div>
                        <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 6, opacity: 0.75 }}>
                            {mode === 'circle'
                                ? `Толщина кольца (fillHeight): ${circleStroke}px`
                                : `Высота заливки (fillHeight): ${fillHeight}px`}
                        </label>
                        {mode === 'circle' ? (
                            <input
                                type="range"
                                min={4}
                                max={20}
                                step={1}
                                value={circleStroke}
                                onChange={(e) => setCircleStroke(parseInt(e.target.value, 10))}
                                style={{ width: '100%', cursor: 'pointer' }}
                            />
                        ) : (
                            <input
                                type="range"
                                min={4}
                                max={barHeight}
                                step={1}
                                value={fillHeight}
                                onChange={(e) => setBarFillHeight(parseInt(e.target.value, 10))}
                                style={{ width: '100%', cursor: 'pointer' }}
                            />
                        )}
                    </div>

                    {/* Цвет */}
                    <div>
                        <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 6, opacity: 0.75 }}>
                            Цвет (activeColor)
                        </div>
                        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                            {COLOR_PRESETS.map((preset) => {
                                const selected = activeColor === preset.value;
                                return (
                                    <button
                                        key={preset.label}
                                        type="button"
                                        title={preset.label}
                                        onClick={() => setActiveColor(preset.value)}
                                        style={{
                                            width: 24,
                                            height: 24,
                                            borderRadius: '50%',
                                            background: preset.swatch,
                                            border: selected
                                                ? '2px solid var(--ifm-font-color-base)'
                                                : '2px solid transparent',
                                            boxShadow: selected ? '0 0 0 2px var(--ifm-background-surface-color) inset' : 'none',
                                            cursor: 'pointer',
                                            padding: 0,
                                        }}
                                    />
                                );
                            })}
                        </div>
                    </div>

                    {/* Подпись значения */}
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 13 }}>
                            <input
                                type="checkbox"
                                checked={showValue}
                                onChange={(e) => setShowValue(e.target.checked)}
                            />
                            Показывать значение (showValue)
                        </label>
                    </div>
                </div>

                {/* Сгенерированный JSX */}
                <pre
                    style={{
                        margin: 0,
                        padding: '12px 16px',
                        fontSize: 13,
                        borderRadius: 0,
                        background: 'var(--ifm-code-background)',
                        overflowX: 'auto',
                    }}
                >
                    <code>{codeSnippet}</code>
                </pre>
            </div>
        </ThemeProvider>
    );
}

export default function ProgressBarDemo() {
    return (
        <BrowserOnly fallback={<div style={{ padding: 24, textAlign: 'center' }}>Загрузка демо…</div>}>
            {() => <ProgressBarPlayground />}
        </BrowserOnly>
    );
}

export function BasicCircleExample() {
    return (
        <LivePreview minHeight={132}>
            <ProgressBar mode="circle" value={0.65} height={90} fillHeight={10} showValue />
        </LivePreview>
    );
}

export function CustomRangeExample() {
    return (
        <LivePreview>
            <ProgressBar
                min={0}
                max={250}
                value={175}
                height={12}
                showValue
                formatValue={(val) => `${val} / 250 МБ`}
            />
        </LivePreview>
    );
}

export function LiquidTubeExample() {
    return (
        <LivePreview>
            <ProgressBar
                value={0.7}
                height={20}
                fillHeight={10}
                activeColor="#10b981"
                inactiveColor="#e5e7eb"
            />
        </LivePreview>
    );
}

export function LayeredTexturesExample() {
    return (
        <LivePreview minHeight={160}>
            <ProgressBar
                value={0.78}
                height={116}
                fillHeight={38}
                trackPaddingLeft={58}
                trackPaddingRight={58}
                borderRadius={0}
                activeColor="#b91c1c"
                inactiveColor="transparent"
                trackStyle={{ height: 38, marginTop: -10, backgroundColor: 'rgba(15, 23, 42, 0.85)' }}
                progressStyle={{ marginTop: -10 }}
                fillImage={{ uri: diagonalStripes }}
                fillImageStyle={{ opacity: 0.35 }}
                trackImage={{ uri: gothikSlider }}
            />
        </LivePreview>
    );
}

