// Abertura: um brilho dourado passa desenhando o "N" do logo e o nome aparece logo abaixo.
import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Image, Text, View, useWindowDimensions } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { NATIVE } from './shared';
import { cores as C } from './data';
import { F } from './tema';
import { ASPECTO_N } from './Marca';

const B = 34; // tamanho do brilho

function Estrela({ size = B, cor = C.madeira }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 40 40">
      <Path d="M20 2 C21.6 13 27 18.4 38 20 C27 21.6 21.6 27 20 38 C18.4 27 13 21.6 2 20 C13 18.4 18.4 13 20 2 Z" fill={cor} />
    </Svg>
  );
}

export default function BrilhoIntro({ onFim }) {
  const { width } = useWindowDimensions();
  const W = Math.min(190, width * 0.44);
  const H = W / ASPECTO_N;

  const p = useRef(new Animated.Value(0)).current; // progresso do desenho 0 → 1
  const gira = useRef(new Animated.Value(0)).current;
  const sai = useRef(new Animated.Value(0)).current; // brilho some
  const nome = useRef(new Animated.Value(0)).current; // nome aparece

  useEffect(() => {
    const loop = Animated.loop(Animated.timing(gira, { toValue: 1, duration: 1400, easing: Easing.linear, useNativeDriver: NATIVE }));
    loop.start();
    Animated.sequence([
      Animated.delay(150),
      Animated.timing(p, { toValue: 1, duration: 1300, easing: Easing.inOut(Easing.cubic), useNativeDriver: false }),
    ]).start(() => {
      Animated.parallel([
        Animated.timing(sai, { toValue: 1, duration: 380, easing: Easing.out(Easing.quad), useNativeDriver: NATIVE }),
        Animated.timing(nome, { toValue: 1, duration: 360, easing: Easing.out(Easing.cubic), useNativeDriver: NATIVE }),
      ]).start(() => loop.stop());
      setTimeout(() => onFim && onFim(), 520);
    });
    return () => loop.stop();
  }, []);

  const largura = p.interpolate({ inputRange: [0, 1], outputRange: [0, W] });
  const xBrilho = p.interpolate({ inputRange: [0, 1], outputRange: [-B / 2, W - B / 2] });
  const yBrilho = p.interpolate({ inputRange: [0, 0.25, 0.5, 0.75, 1], outputRange: [H * 0.55, H * 0.15, H * 0.9, H * 0.2, H * 0.05] });

  return (
    <View style={{ alignItems: 'center' }}>
      <View style={{ width: W, height: H }}>
        <Animated.View style={{ position: 'absolute', left: 0, top: 0, height: H, width: largura, overflow: 'hidden' }}>
          <Image source={require('../assets/logo-dourado.png')} style={{ width: W, height: H }} resizeMode="contain" />
        </Animated.View>
        <Animated.View
          style={{
            position: 'absolute',
            left: xBrilho,
            top: Animated.subtract(yBrilho, B / 2),
            opacity: sai.interpolate({ inputRange: [0, 1], outputRange: [1, 0] }),
            transform: [
              { rotate: gira.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '180deg'] }) },
              { scale: sai.interpolate({ inputRange: [0, 1], outputRange: [1, 1.8] }) },
            ],
          }}
        >
          <Estrela />
        </Animated.View>
      </View>
      <Animated.View
        style={{
          alignItems: 'center',
          marginTop: 18,
          opacity: nome,
          transform: [{ translateY: nome.interpolate({ inputRange: [0, 1], outputRange: [8, 0] }) }],
        }}
      >
        <Text style={{ fontFamily: F.tituloLeve, fontSize: 26, color: C.preto }}>Nathália Oliveira</Text>
        <View style={{ width: 150, height: 1, backgroundColor: C.madeira, marginVertical: 8 }} />
        <Text style={{ fontFamily: F.forte, fontSize: 10.5, letterSpacing: 3.4, color: C.madeira }}>ESTÉTICA E TRICOLOGIA</Text>
      </Animated.View>
    </View>
  );
}
