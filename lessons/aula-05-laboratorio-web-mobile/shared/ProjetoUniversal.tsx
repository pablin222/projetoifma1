import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';

// Configuração compartilhada pela tela web e pela tela mobile.
export const TITULO_APLICACAO = 'Memórias do IFMA';
export const DICA_CAMPO = 'Ex.: Biblioteca escolar';
export const MINIMO_CARACTERES = 7;
export const MAXIMO_CARACTERES = 30;
export const TEXTO_BOTAO = 'Salvar registro de memória';
export const PREFIXO_ERRO = 'Título curto: digite no mínimo';
export const MENSAGEM_SUCESSO = 'Registro validado nesta sessão.';
export const COR_BOTAO = '#1f4f83';

export function validarTitulo(valor: string) {
  const texto = valor.trim();
  const erro = texto.length < MINIMO_CARACTERES
    ? PREFIXO_ERRO + ' ' + MINIMO_CARACTERES + ' caracteres.'
    : texto.length > MAXIMO_CARACTERES
      ? 'O limite é de ' + MAXIMO_CARACTERES + ' caracteres.' : '';
  return { valido: !erro, texto, erro };
}

export default function ProjetoUniversal() {
  const [titulo, setTitulo] = useState('');
  const [registros, setRegistros] = useState<string[]>([]);
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState('');
  const orientacao = `Digite de ${MINIMO_CARACTERES} a ${MAXIMO_CARACTERES} caracteres. Espaços nas extremidades não contam.`;
  function registrar() {
    const resultado = validarTitulo(titulo);
    if (!resultado.valido) {
      setErro(resultado.erro);
      setSucesso('');
      return;
    }
    setRegistros(atual => [...atual, resultado.texto]);
    setTitulo('');
    setErro('');
    setSucesso(MENSAGEM_SUCESSO);
  }
  return <View testID="app-universal" style={styles.painel}>
    <Text style={styles.selo}>IFMA · LABORATÓRIO WEB E MOBILE</Text>
    <Text accessibilityRole="header" style={styles.titulo}>{TITULO_APLICACAO}</Text>
    <Text style={styles.subtitulo}>Crie um registro fictício nesta sessão.</Text>
    <Text style={styles.rotulo}>Título da memória</Text>
    <TextInput testID="campo-titulo" accessibilityLabel="Título da memória" accessibilityHint={orientacao}
      value={titulo} placeholder={DICA_CAMPO} style={styles.campo}
      onChangeText={valor => { setTitulo(valor); setErro(''); setSucesso(''); }}
      onSubmitEditing={registrar} />
    <Text testID="ajuda-titulo" style={styles.ajuda}>{orientacao}</Text>
    <Text testID="contador-caracteres" style={styles.ajuda}>Caracteres considerados: {titulo.trim().length}</Text>
    {!!erro && <Text testID="erro-titulo" accessibilityRole="alert" style={styles.erro}>{erro}</Text>}
    <Pressable testID="botao-registrar" accessibilityRole="button" accessibilityLabel={TEXTO_BOTAO}
      onPress={registrar} style={({ pressed }) => [styles.botao, pressed && { opacity: 0.8 }]}>
      <Text style={styles.textoBotao}>{TEXTO_BOTAO}</Text>
    </Pressable>
    {!!sucesso && <Text testID="mensagem-sucesso" accessibilityRole="alert" style={styles.sucesso}>{sucesso}</Text>}
    <View style={styles.resumo}>
      <Text style={styles.rotulo}>REGISTROS NESTA SESSÃO</Text>
      <Text testID="contador" style={styles.numero}>{registros.length}</Text>
      <Text style={styles.rotulo}>ÚLTIMA MEMÓRIA</Text>
      <Text testID="ultima-memoria" style={styles.subtitulo}>{registros.at(-1) || 'Nenhuma memória registrada'}</Text>
    </View>
    <Text style={styles.ajuda}>Protótipo local. Sem envio, servidor ou persistência.</Text>
  </View>;
}
const styles = StyleSheet.create({
  painel:{ backgroundColor:'#fff',borderColor:'#d4e0e7',borderWidth:1,borderRadius:16,padding:22,width:'100%',gap:10 },
  selo:{color:'#166534',fontSize:11,fontWeight:'800'},titulo:{fontSize:26,fontWeight:'800',color:'#173c29'},subtitulo:{fontSize:15,color:'#334155'},
  rotulo:{fontSize:14,fontWeight:'700',color:'#334155'},campo:{minHeight:48,borderWidth:1,borderColor:'#64748b',borderRadius:8,padding:12,fontSize:16,color:'#172b23'},ajuda:{fontSize:13,color:'#475569'},
  erro:{color:'#9f1239'},sucesso:{color:'#166534',fontWeight:'700'},botao:{minHeight:48,backgroundColor:COR_BOTAO,borderRadius:8,alignItems:'center',justifyContent:'center',padding:12},textoBotao:{color:'#fff',fontWeight:'700',textAlign:'center'},
  resumo:{backgroundColor:'#eef5f7',padding:16,borderRadius:10,gap:8},numero:{fontSize:32,color:COR_BOTAO,fontWeight:'800'}
});
