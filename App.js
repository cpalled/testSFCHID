import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Image,
  SafeAreaView,
  StatusBar,
} from 'react-native';

// Dairy products data
const dairyProducts = [
  {
    id: 1,
    name: 'Milk',
    icon: '🥛',
    description: 'Fresh and pure cow milk, rich in calcium and protein.',
    benefits: [
      'Rich source of calcium for strong bones',
      'High-quality protein for muscle building',
      'Contains vitamins A, D, and B12',
      'Helps in maintaining healthy teeth'
    ],
    nutritionPer100ml: {
      calories: '42 kcal',
      protein: '3.4g',
      fat: '1g',
      carbs: '5g',
      calcium: '125mg'
    }
  },
  {
    id: 2,
    name: 'Curd (Dahi)',
    icon: '🥣',
    description: 'Traditionally made yogurt, excellent for digestion.',
    benefits: [
      'Rich in probiotics for gut health',
      'Improves digestion',
      'Boosts immunity',
      'Cooling effect on body',
      'Good for skin health'
    ],
    nutritionPer100g: {
      calories: '60 kcal',
      protein: '3.5g',
      fat: '3.3g',
      carbs: '4.7g',
      calcium: '121mg'
    }
  },
  {
    id: 3,
    name: 'Paneer',
    icon: '🧀',
    description: 'Fresh cottage cheese, high in protein.',
    benefits: [
      'Excellent protein source',
      'Builds strong bones and teeth',
      'Good for weight management',
      'Helps in muscle development',
      'Rich in phosphorus'
    ],
    nutritionPer100g: {
      calories: '265 kcal',
      protein: '18g',
      fat: '20g',
      carbs: '1.2g',
      calcium: '208mg'
    }
  },
  {
    id: 4,
    name: 'Butter',
    icon: '🧈',
    description: 'Creamy and delicious, made from pure milk fat.',
    benefits: [
      'Source of vitamins A, D, E, K',
      'Provides energy',
      'Contains healthy fatty acids',
      'Good for brain development',
      'Improves skin health'
    ],
    nutritionPer100g: {
      calories: '717 kcal',
      protein: '0.9g',
      fat: '81g',
      carbs: '0.1g',
      calcium: '24mg'
    }
  },
  {
    id: 5,
    name: 'Ghee (Clarified Butter)',
    icon: '🫙',
    description: 'Traditional clarified butter, pure and aromatic.',
    benefits: [
      'Boosts digestive fire (Agni)',
      'Rich in fat-soluble vitamins',
      'Has anti-inflammatory properties',
      'Good for heart health in moderation',
      'Enhances taste and nutrition'
    ],
    nutritionPer100g: {
      calories: '900 kcal',
      protein: '0g',
      fat: '100g',
      carbs: '0g',
      calcium: '4mg'
    }
  },
  {
    id: 6,
    name: 'Buttermilk (Chaas)',
    icon: '🥤',
    description: 'Refreshing drink made from curd, perfect for summers.',
    benefits: [
      'Excellent for hydration',
      'Aids in digestion',
      'Low in calories',
      'Cooling effect',
      'Rich in probiotics'
    ],
    nutritionPer100ml: {
      calories: '40 kcal',
      protein: '3.3g',
      fat: '0.9g',
      carbs: '4.8g',
      calcium: '116mg'
    }
  },
  {
    id: 7,
    name: 'Cream',
    icon: '🍦',
    description: 'Rich and thick milk cream, perfect for desserts.',
    benefits: [
      'Rich in vitamins A and D',
      'Provides instant energy',
      'Good for skin when applied topically',
      'Contains essential fatty acids',
      'Helps in nutrient absorption'
    ],
    nutritionPer100g: {
      calories: '340 kcal',
      protein: '2.2g',
      fat: '36g',
      carbs: '2.7g',
      calcium: '65mg'
    }
  },
  {
    id: 8,
    name: 'Lassi',
    icon: '🥛',
    description: 'Traditional yogurt-based drink, sweet or salty.',
    benefits: [
      'Refreshing and hydrating',
      'Good for digestion',
      'Cooling in summer',
      'Rich in probiotics',
      'Instant energy provider'
    ],
    nutritionPer100ml: {
      calories: '80 kcal',
      protein: '2.8g',
      fat: '2.5g',
      carbs: '12g',
      calcium: '95mg'
    }
  }
];

export default function App() {
  const [screen, setScreen] = useState('welcome'); // 'welcome' | 'home' | 'detail'
  const [selectedProduct, setSelectedProduct] = useState(null);

  const ProductCard = ({ product }) => (
    <TouchableOpacity
      style={styles.productCard}
      onPress={() => { setSelectedProduct(product); setScreen('detail'); }}
    >
      <Text style={styles.productIcon}>{product.icon}</Text>
      <Text style={styles.productName}>{product.name}</Text>
    </TouchableOpacity>
  );

  const ProductDetail = ({ product }) => (
    <View style={styles.detailWrapper}>
      <View style={styles.backBar}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => { setSelectedProduct(null); setScreen('home'); }}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Text style={styles.backButtonText}>‹</Text>
          <Text style={styles.backButtonLabel}>Back</Text>
        </TouchableOpacity>
        <Text style={styles.backBarTitle}>{product.name}</Text>
        <View style={styles.backBarSpacer} />
      </View>

      <ScrollView style={styles.detailContainer}>
      <View style={styles.detailHeader}>
        <Text style={styles.detailIcon}>{product.icon}</Text>
        <Text style={styles.detailTitle}>{product.name}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Description</Text>
        <Text style={styles.descriptionText}>{product.description}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Health Benefits</Text>
        {product.benefits.map((benefit, index) => (
          <View key={index} style={styles.benefitItem}>
            <Text style={styles.bulletPoint}>✓</Text>
            <Text style={styles.benefitText}>{benefit}</Text>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Nutrition Facts</Text>
        <View style={styles.nutritionTable}>
          {Object.entries(product.nutritionPer100ml || product.nutritionPer100g).map(([key, value]) => (
            <View key={key} style={styles.nutritionRow}>
              <Text style={styles.nutritionKey}>{key.charAt(0).toUpperCase() + key.slice(1)}:</Text>
              <Text style={styles.nutritionValue}>{value}</Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
    </View>
  );

  const WelcomeScreen = () => (
    <View style={styles.welcomeContainer}>
      <View style={styles.welcomeContent}>
        <Text style={styles.welcomeEmoji}>🙏</Text>
        <Text style={styles.welcomeTitle}>Madhur Dairy</Text>
        <Text style={styles.welcomeTagline}>Pure & Natural Dairy Products</Text>
        <Text style={styles.welcomeDesc}>
          Fresh dairy products delivered straight from the farm to your table.
        </Text>
      </View>
      <TouchableOpacity style={styles.welcomeButton} onPress={() => setScreen('home')}>
        <Text style={styles.welcomeButtonText}>Explore Products →</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {screen === 'welcome' && <WelcomeScreen />}

      {screen === 'home' && (
        <View style={styles.homeContainer}>
          <View style={styles.header}>
            <TouchableOpacity
              style={styles.headerBackButton}
              onPress={() => setScreen('welcome')}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Text style={styles.backButtonText}>‹</Text>
              <Text style={styles.backButtonLabel}>Back</Text>
            </TouchableOpacity>
            <View style={styles.headerCenter}>
              <Text style={styles.namaste}>🙏</Text>
              <Text style={styles.title}>Madhur Dairy</Text>
              <Text style={styles.subtitle}>Pure & Natural Dairy Products</Text>
            </View>
          </View>

          <ScrollView
            contentContainerStyle={styles.gridContainer}
            showsVerticalScrollIndicator={false}
          >
            {dairyProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </ScrollView>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Tap any product to learn more</Text>
          </View>
        </View>
      )}

      {screen === 'detail' && selectedProduct && (
        <ProductDetail product={selectedProduct} />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8DC',
  },
  welcomeContainer: {
    flex: 1,
    backgroundColor: '#FFE4B5',
    justifyContent: 'space-between',
    padding: 30,
  },
  welcomeContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  welcomeEmoji: {
    fontSize: 80,
    marginBottom: 20,
  },
  welcomeTitle: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#8B4513',
    marginBottom: 8,
    textAlign: 'center',
  },
  welcomeTagline: {
    fontSize: 18,
    color: '#A0522D',
    fontStyle: 'italic',
    marginBottom: 24,
    textAlign: 'center',
  },
  welcomeDesc: {
    fontSize: 16,
    color: '#8B4513',
    textAlign: 'center',
    lineHeight: 24,
    opacity: 0.8,
  },
  welcomeButton: {
    backgroundColor: '#FF8C00',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginBottom: 10,
  },
  welcomeButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  homeContainer: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 12,
    backgroundColor: '#FFE4B5',
    borderBottomWidth: 2,
    borderBottomColor: '#FF8C00',
  },
  headerBackButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 8,
    backgroundColor: '#FF8C00',
    minWidth: 70,
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
    marginRight: 70,
  },
  namaste: {
    fontSize: 24,
    marginBottom: 2,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#8B4513',
    marginBottom: 3,
  },
  subtitle: {
    fontSize: 13,
    color: '#A0522D',
    fontStyle: 'italic',
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 10,
    justifyContent: 'space-around',
  },
  productCard: {
    width: '45%',
    aspectRatio: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    margin: 5,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    borderWidth: 2,
    borderColor: '#FFD700',
  },
  productIcon: {
    fontSize: 50,
    marginBottom: 10,
  },
  productName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#8B4513',
    textAlign: 'center',
  },
  detailWrapper: {
    flex: 1,
  },
  backBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFE4B5',
    borderBottomWidth: 2,
    borderBottomColor: '#FF8C00',
    paddingHorizontal: 8,
    paddingVertical: 10,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 8,
    backgroundColor: '#FF8C00',
    minWidth: 70,
  },
  backButtonText: {
    fontSize: 24,
    color: '#FFFFFF',
    fontWeight: 'bold',
    lineHeight: 26,
    marginRight: 2,
  },
  backButtonLabel: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  backBarTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#8B4513',
    textAlign: 'center',
  },
  backBarSpacer: {
    minWidth: 70,
  },
  detailContainer: {
    flex: 1,
    backgroundColor: '#FFF8DC',
  },
  detailHeader: {
    alignItems: 'center',
    padding: 30,
    backgroundColor: '#FFE4B5',
    borderBottomWidth: 2,
    borderBottomColor: '#FF8C00',
  },
  detailIcon: {
    fontSize: 80,
    marginBottom: 10,
  },
  detailTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#8B4513',
  },
  section: {
    padding: 20,
    backgroundColor: '#FFFFFF',
    marginVertical: 10,
    marginHorizontal: 15,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FF8C00',
    marginBottom: 15,
  },
  descriptionText: {
    fontSize: 16,
    color: '#555',
    lineHeight: 24,
  },
  benefitItem: {
    flexDirection: 'row',
    marginBottom: 10,
    alignItems: 'flex-start',
  },
  bulletPoint: {
    fontSize: 18,
    color: '#32CD32',
    marginRight: 10,
    fontWeight: 'bold',
  },
  benefitText: {
    flex: 1,
    fontSize: 16,
    color: '#555',
    lineHeight: 24,
  },
  nutritionTable: {
    backgroundColor: '#FFF8DC',
    padding: 15,
    borderRadius: 8,
  },
  nutritionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#FFE4B5',
  },
  nutritionKey: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#8B4513',
  },
  nutritionValue: {
    fontSize: 16,
    color: '#555',
  },
  footer: {
    padding: 15,
    backgroundColor: '#FFE4B5',
    alignItems: 'center',
    borderTopWidth: 2,
    borderTopColor: '#FF8C00',
  },
  footerText: {
    fontSize: 14,
    color: '#8B4513',
    fontStyle: 'italic',
  },
});
