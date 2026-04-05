import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { products } from '../../data/products';
import { styles } from './styles';

export default function Catalogo() {
  const featured = products.filter((product) => product.destaque).slice(0, 4);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.topCard}>
        <Text style={styles.topTitle}>Nosso catálogo 3D</Text>
        <Text style={styles.topText}>
          Role para o lado ou para baixo e conheça peças criativas, úteis e personalizadas.
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Destaques da loja</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalList}>
        {featured.map((produto) => (
          <View key={produto.nome} style={styles.highlightCard}>
            <View style={styles.highlightImage}>
              <Text style={styles.highlightImageText}>{produto.categoria}</Text>
            </View>
            <Text style={styles.productName}>{produto.nome}</Text>
            <Text style={styles.productPrice}>{produto.preco}</Text>
            <Text style={styles.productDescription}>{produto.descricao}</Text>
            <TouchableOpacity style={styles.buyButton}>
              <Text style={styles.buyButtonText}>Adicionar interesse</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>

      <Text style={styles.sectionTitle}>Todos os produtos</Text>
      {products.map((produto) => (
        <View key={produto.nome} style={styles.listCard}>
          <View style={styles.listImage}>
            <Text style={styles.listImageText}>3D</Text>
          </View>
          <View style={styles.listContent}>
            <Text style={styles.listCategory}>{produto.categoria}</Text>
            <Text style={styles.listName}>{produto.nome}</Text>
            <Text style={styles.listDescription}>{produto.descricao}</Text>
            <View style={styles.listFooter}>
              <Text style={styles.listPrice}>{produto.preco}</Text>
              <TouchableOpacity style={styles.smallButton}>
                <Text style={styles.smallButtonText}>Ver mais</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}
