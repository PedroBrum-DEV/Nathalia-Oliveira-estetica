// Logo da Dra. Nathália Oliveira: o "N" com o rosto em traço dourado + nome
import React from 'react';
import { Image, Text, View } from 'react-native';
import { cores as C } from './data';
import { F } from './tema';

export const ASPECTO_N = 633 / 513;

export function Marca({ altura = 46, claro, soN }) {
  const n = claro ? require('../assets/logo-branco.png') : require('../assets/logo-dourado.png');
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: altura * 0.24 }}>
      <Image source={n} style={{ height: altura, width: altura * ASPECTO_N }} resizeMode="contain" />
      {!soN && (
        <View>
          <Text
            numberOfLines={1}
            style={{ fontFamily: F.tituloLeve, fontSize: altura * 0.4, lineHeight: altura * 0.48, color: claro ? C.branco : C.preto, letterSpacing: 0.2 }}
          >
            Nathália Oliveira
          </Text>
          <Text
            numberOfLines={1}
            style={{ fontFamily: F.forte, fontSize: Math.max(8, altura * 0.17), letterSpacing: altura * 0.06, color: claro ? C.madeiraClara : C.madeira, marginTop: 2 }}
          >
            ESTÉTICA E TRICOLOGIA
          </Text>
        </View>
      )}
    </View>
  );
}
