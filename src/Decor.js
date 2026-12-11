// Elementos decorativos: textura de fundo, ilustrações em traço, palavras gigantes vazadas e faixa animada.
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Defs, Path, Pattern, Rect, Text as SvgText } from 'react-native-svg';
import { cores as C } from './data';
import { NATIVE } from './shared';
import { F } from './tema';

let contador = 0;

/* Textura de pontinhos cobrindo o fundo da seção */
export function Textura({ cor = C.preto, opacidade = 0.07, espaco = 16, raio = 1.1 }) {
  const id = useRef(`tx${++contador}`).current;
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <Svg width="100%" height="100%">
        <Defs>
          <Pattern id={id} x="0" y="0" width={espaco} height={espaco} patternUnits="userSpaceOnUse">
            <Circle cx={espaco / 2} cy={espaco / 2} r={raio} fill={cor} fillOpacity={opacidade} />
          </Pattern>
        </Defs>
        <Rect x="0" y="0" width="100%" height="100%" fill={`url(#${id})`} />
      </Svg>
    </View>
  );
}

/* Palavra gigante só com o contorno (fica atrás do conteúdo) */
export function TextoGigante({ texto, tamanho = 220, cor = C.preto, opacidade = 0.07, style }) {
  const largura = Math.ceil(texto.length * tamanho * 0.62) + 20;
  const altura = Math.ceil(tamanho * 1.1);
  return (
    <View pointerEvents="none" style={[{ position: 'absolute' }, style]}>
      <Svg width={largura} height={altura}>
        <SvgText
          x="4"
          y={tamanho * 0.86}
          fontSize={tamanho}
          fontFamily={F.titulo}
          fill="none"
          stroke={cor}
          strokeOpacity={opacidade}
          strokeWidth={1.6}
        >
          {texto}
        </SvgText>
      </Svg>
    </View>
  );
}

/* Ilustrações em traço fino */
const base = (size, cor, largura = 1.8) => ({
  width: size,
  height: size,
  viewBox: '0 0 120 120',
  fill: 'none',
  stroke: cor,
  strokeWidth: largura,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
});

export function FolhaTraco({ size = 140, cor = C.madeira }) {
  return (
    <Svg {...base(size, cor, 1.6)}>
      <Path d="M20 108 C40 80 62 52 104 14" />
      <Path d="M44 78 C30 70 24 56 28 42 C42 48 50 62 44 78 Z" />
      <Path d="M58 60 C70 50 86 50 98 58 C86 68 70 70 58 60 Z" />
      <Path d="M66 50 C58 38 58 24 66 12 C76 24 76 38 66 50 Z" />
      <Path d="M36 92 C50 90 62 96 70 106 C56 108 44 104 36 92 Z" />
    </Svg>
  );
}

export function GotaTraco({ size = 140, cor = C.madeira }) {
  return (
    <Svg {...base(size, cor, 1.6)}>
      <Path d="M50 10 L70 10 L70 22 L50 22 Z" />
      <Path d="M54 22 L54 30 M66 22 L66 30" />
      <Path d="M42 30 L78 30 Q86 30 86 40 L86 104 Q86 112 78 112 L42 112 Q34 112 34 104 L34 40 Q34 30 42 30 Z" />
      <Path d="M34 58 L86 58 M34 92 L86 92" />
      <Path d="M60 66 C54 74 52 78 52 81 C52 85 56 88 60 88 C64 88 68 85 68 81 C68 78 66 74 60 66 Z" />
    </Svg>
  );
}

export function RostoTraco({ size = 140, cor = C.madeira }) {
  return (
    <Svg {...base(size, cor, 1.6)}>
      <Path d="M70 10 C46 8 30 24 30 44 C30 50 26 54 22 60 C20 63 24 65 28 65 C26 70 28 72 30 73 C28 77 30 80 33 81 C32 88 36 92 44 92 C52 92 54 96 54 112" />
      <Path d="M70 10 C92 12 104 30 102 52 C100 70 90 82 86 112" />
      <Path d="M60 30 C66 26 74 26 80 30" />
    </Svg>
  );
}

export function BrilhoTraco({ size = 60, cor = C.madeira }) {
  return (
    <Svg {...base(size, cor)}>
      <Path d="M60 14 L67 53 L106 60 L67 67 L60 106 L53 67 L14 60 L53 53 Z" />
    </Svg>
  );
}

/* Flutua e gira devagar, sem chamar atenção */
export function Flutuante({ children, style, amplitude = 12, giro = 6, duracao = 6000, atraso = 0 }) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const anim = Animated.loop(
      Animated.sequence([
        Animated.timing(v, { toValue: 1, duration: duracao, delay: atraso, easing: Easing.inOut(Easing.sin), useNativeDriver: NATIVE }),
        Animated.timing(v, { toValue: 0, duration: duracao, easing: Easing.inOut(Easing.sin), useNativeDriver: NATIVE }),
      ])
    );
    anim.start();
    return () => anim.stop();
  }, []);
  return (
    <Animated.View
      pointerEvents="none"
      style={[
        { position: 'absolute' },
        style,
        {
          transform: [
            { translateY: v.interpolate({ inputRange: [0, 1], outputRange: [0, -amplitude] }) },
            { rotate: v.interpolate({ inputRange: [0, 1], outputRange: ['0deg', `${giro}deg`] }) },
          ],
        },
      ]}
    >
      {children}
    </Animated.View>
  );
}

/* Faixa preta com os serviços passando sem parar */
export function Faixa({ itens, altura = 64, tamanho = 26, velocidade = 40 }) {
  const [largura, setLargura] = useState(0);
  const x = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (!largura) return;
    x.setValue(0);
    const anim = Animated.loop(
      Animated.timing(x, { toValue: -largura, duration: (largura / velocidade) * 1000, easing: Easing.linear, useNativeDriver: NATIVE })
    );
    anim.start();
    return () => anim.stop();
  }, [largura]);
  const grupo = (chave, medir) => (
    <View key={chave} style={st.grupo} onLayout={medir ? (e) => setLargura(e.nativeEvent.layout.width) : undefined}>
      {itens.map((t, i) => (
        <View key={i} style={st.item}>
          <Text style={[st.txt, { fontSize: tamanho }, i % 2 === 1 && st.txtItalico]}>{t}</Text>
          <Text style={[st.sep, { fontSize: tamanho * 0.6 }]}>✂</Text>
        </View>
      ))}
    </View>
  );
  return (
    <View style={[st.faixa, { height: altura }]}>
      <Animated.View style={{ flexDirection: 'row', transform: [{ translateX: x }] }}>
        {grupo('a', true)}
        {grupo('b')}
        {grupo('c')}
      </Animated.View>
    </View>
  );
}

const st = StyleSheet.create({
  faixa: { backgroundColor: C.ouroBotao, overflow: 'hidden', justifyContent: 'center' },
  grupo: { flexDirection: 'row', alignItems: 'center' },
  item: { flexDirection: 'row', alignItems: 'center' },
  txt: { fontFamily: F.titulo, color: C.branco, paddingHorizontal: 22 },
  txtItalico: { fontFamily: F.italico, color: '#D3C3A8' },
  sep: { color: '#8B7865' },
});
