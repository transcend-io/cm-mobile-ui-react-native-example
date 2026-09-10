import { Feather } from '@expo/vector-icons';
import { useConsent, useConsentUI } from '@transcend-io/cm-mobile-ui-react-native';
import { useEffect, useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SvgUri } from 'react-native-svg';
import { ArchitectureBadge } from '../components/ArchitectureBadge';

const PRODUCT_CARDS = [
  {
    title: 'New Short Sleeve T-Shirt',
    price: '25,00 US$ USD',
    image: require('../../assets/images/img_t_shirt_0.png'),
    bgColor: '#7928CA',
    hero: true,
  },
  {
    title: 'Lightweight Jacket',
    price: '249,00 US$ USD',
    image: require('../../assets/images/img_lightweight_jacket_0.png'),
    bgColor: '#000000',
  },
  {
    title: 'Shirt',
    price: '25,00 US$ USD',
    image: require('../../assets/images/img_drop_shirt_0.png'),
    bgColor: '#FF0080',
  },
];

export function DemoStore() {
  const { width } = useWindowDimensions();
  const { consent, getSdkConsentStatus } = useConsent();
  const [showAds, setShowAds] = useState(false);
  const { autoShowConsentManager } = useConsentUI();
  const isDesktop = width >= 980;

  useEffect(() => {
    autoShowConsentManager();
  }, [autoShowConsentManager]);

  useEffect(() => {
    getSdkConsentStatus('io.transcend.test.tracker').then((status) => {
      setShowAds(status === 'ALLOW');
    });
  }, [consent, getSdkConsentStatus]);

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <View style={styles.root}>
        <View style={styles.storeHeader}>
          <Feather color="#ffffff" name="shopping-cart" size={24} />
          <View style={styles.storeTabs}>
            <Text style={styles.storeTabActive}>All</Text>
            <Text style={styles.storeTab}>New Arrivals</Text>
            <Text style={styles.storeTab}>Featured</Text>
          </View>
          <ArchitectureBadge />
        </View>

        <ScrollView
          contentContainerStyle={[
            styles.scrollContent,
            isDesktop ? styles.scrollDesktop : styles.scrollMobile,
          ]}
        >
          <View style={styles.productGrid}>
            <View
              style={[
                styles.productCard,
                styles.productHeroCard,
                { backgroundColor: PRODUCT_CARDS[0]?.bgColor },
              ]}
            >
              <View style={styles.heroImageWrap}>
                <Image
                  source={PRODUCT_CARDS[0]?.image}
                  style={styles.heroImage}
                />
              </View>
              <View style={[styles.productLabel, styles.productLabelHero]}>
                <Text style={[styles.productTitle, styles.productTitleHero]}>
                  {PRODUCT_CARDS[0]?.title}
                </Text>
                <Text style={[styles.productPrice, styles.productPriceHero]}>
                  {PRODUCT_CARDS[0]?.price}
                </Text>
              </View>
            </View>

            <View style={styles.productRow}>
              {PRODUCT_CARDS.slice(1).map((product) => (
                <View
                  key={product.title}
                  style={[
                    styles.productCard,
                    styles.productSmallCard,
                    { backgroundColor: product.bgColor },
                  ]}
                >
                  <View style={styles.productImageWrap}>
                    <Image source={product.image} style={styles.productImage} />
                  </View>
                  <View style={[styles.productLabel, styles.productLabelSmall]}>
                    <Text style={styles.productTitle}>{product.title}</Text>
                    <Text style={styles.productPrice}>{product.price}</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>

          {showAds && (
            <View style={styles.privacyImageWrap}>
              <SvgUri
                uri="https://privacy.transcend.io/3fda892ab5ec28f4e434.svg"
                width="100%"
                height="100%"
              />
            </View>
          )}

          <View style={styles.editorialSection}>
            <Text style={styles.editorialTitle}>
              Dessert dragée{'\n'}halvah croissant.
            </Text>
            <Text style={styles.editorialBody}>
              Cupcake ipsum dolor sit amet lemon drops pastry cotton candy.
              Sweet carrot cake macaroon bonbon croissant fruitcake jujubes
              macaroon oat cake. Soufflé bonbon caramels jelly beans. Tiramisu
              sweet roll cheesecake pie carrot cake.
            </Text>
            <Text style={styles.editorialLink}>Read it here -&gt;</Text>
          </View>

          <View style={styles.storeFooter}>
            <View style={styles.storeFooterTop}>
              <View style={styles.storeFooterBrandWrap}>
                <Feather color="#ffffff" name="shopping-cart" size={16} />
                <Text style={styles.storeFooterBrand}>eShopIt</Text>
              </View>
              <Text style={styles.storeFooterNav}>Home</Text>
              <Feather color="#ffffff" name="help-circle" size={18} />
            </View>
            <View style={styles.storeFooterDivider} />
            <View style={styles.storeFooterBottom}>
              <Text style={styles.storeFooterMeta}>
                © 2026 eShopIt, Inc. All rights reserved.
              </Text>
              <Text style={styles.storeFooterMetaStrong}>
                Demo of Transcend
              </Text>
            </View>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#000000',
  },
  root: {
    flex: 1,
    backgroundColor: '#000000',
  },
  scrollContent: {
    paddingBottom: 20,
    gap: 0,
  },
  scrollDesktop: {
    paddingHorizontal: 0,
    paddingTop: 0,
  },
  scrollMobile: {
    paddingHorizontal: 0,
    paddingTop: 0,
  },
  storeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    paddingTop: 8,
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  storeTabs: {
    flexDirection: 'row',
    gap: 24,
  },
  storeTabActive: {
    fontSize: 15,
    fontWeight: '700',
    color: '#ffffff',
  },
  storeTab: {
    fontSize: 15,
    color: '#888888',
  },
  productGrid: {
    gap: 0,
  },
  productRow: {
    flexDirection: 'row',
  },
  productCard: {
    overflow: 'hidden',
    position: 'relative',
  },
  productHeroCard: {
    aspectRatio: 0.9,
  },
  productSmallCard: {
    aspectRatio: 1,
    flex: 1,
  },
  heroImageWrap: {
    ...StyleSheet.absoluteFillObject,
    padding: 20,
    paddingTop: 60,
  },
  heroImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  productImageWrap: {
    ...StyleSheet.absoluteFillObject,
    padding: 20,
  },
  productImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  privacyImageWrap: {
    width: '100%',
    aspectRatio: 16 / 9,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 50,
  },
  productLabel: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: '#ffffff',
  },
  productLabelHero: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    top: 32,
    left: 24,
  },
  productLabelSmall: {
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  productTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#000000',
  },
  productTitleHero: {
    fontSize: 24,
    fontWeight: '800',
    lineHeight: 28,
  },
  productPrice: {
    marginTop: 4,
    fontSize: 11,
    color: '#000000',
  },
  productPriceHero: {
    fontSize: 16,
    lineHeight: 20,
  },
  editorialSection: {
    paddingHorizontal: 32,
    paddingVertical: 24,
    gap: 16,
  },
  editorialTitle: {
    fontSize: 42,
    lineHeight: 46,
    fontWeight: '900',
    color: '#ffffff',
  },
  editorialBody: {
    fontSize: 16,
    lineHeight: 24,
    color: '#ffffff',
    letterSpacing: 0.1,
  },
  editorialLink: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ffffff',
  },
  storeFooter: {
    padding: 16,
    gap: 16,
    backgroundColor: '#000000',
  },
  storeFooterTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  storeFooterBrandWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  storeFooterBrand: {
    fontSize: 18,
    fontWeight: '900',
    color: '#ffffff',
  },
  storeFooterNav: {
    marginLeft: 'auto',
    marginRight: 'auto',
    color: '#888888',
  },
  storeFooterDivider: {
    height: 1,
    backgroundColor: '#333333',
  },
  storeFooterBottom: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    justifyContent: 'space-between',
  },
  storeFooterMeta: {
    fontSize: 12,
    color: '#888888',
  },
  storeFooterMetaStrong: {
    fontSize: 12,
    color: '#ffffff',
  },
});
