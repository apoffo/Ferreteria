/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  ShoppingCart, 
  Menu, 
  Phone, 
  MapPin, 
  Facebook, 
  Instagram, 
  ChevronRight,
  Hammer,
  PaintBucket,
  Zap,
  HardHat,
  Droplets,
  Package
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Separator } from '@/components/ui/separator';

import { PRODUCTS } from './data/products';
import { Category, Product } from './types';

const CATEGORIES: { name: Category; icon: any }[] = [
  { name: 'Todas', icon: Package },
  { name: 'Herramientas', icon: Hammer },
  { name: 'Pintura', icon: PaintBucket },
  { name: 'Electricidad', icon: Zap },
  { name: 'Construcción', icon: HardHat },
  { name: 'Plomería', icon: Droplets },
];

const BRANDS = [
  { 
    name: 'Plavicon', 
    description: 'Expertos en impermeabilización y pinturas de alta calidad.',
    color: 'bg-blue-600',
    image: 'https://picsum.photos/seed/plavicon-brand/800/400'
  },
  { 
    name: 'Sica', 
    description: 'Líder en materiales eléctricos y soluciones de iluminación.',
    color: 'bg-red-600',
    image: 'https://picsum.photos/seed/sica-brand/800/400'
  },
  { 
    name: 'Megaflex', 
    description: 'Soluciones integrales para la construcción e impermeabilización.',
    color: 'bg-orange-600',
    image: 'https://picsum.photos/seed/megaflex-brand/800/400'
  }
];

export default function App() {
  const [activeCategory, setActiveCategory] = useState<Category>('Todas');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(product => {
      const matchesCategory = activeCategory === 'Todas' || product.category === activeCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           product.brand.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const promotions = useMemo(() => PRODUCTS.filter(p => p.isPromotion), []);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Bar */}
      <div className="bg-brand-dark text-white py-2 px-4 text-xs flex justify-between items-center">
        <div className="flex gap-4">
          <span className="flex items-center gap-1"><Phone size={12} /> 0800-FERRE-PRO</span>
          <span className="flex items-center gap-1"><MapPin size={12} /> Av. Rivadavia 1234, CABA</span>
        </div>
        <div className="flex gap-3">
          <Facebook size={14} className="cursor-pointer hover:text-brand-orange transition-colors" />
          <Instagram size={14} className="cursor-pointer hover:text-brand-orange transition-colors" />
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-bottom border-zinc-200">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between gap-8">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-brand-orange rounded-lg flex items-center justify-center text-white">
              <Hammer size={24} />
            </div>
            <h1 className="text-2xl font-black tracking-tighter text-brand-dark">
              FERRETERÍA<span className="text-brand-orange">PRO</span>
            </h1>
          </div>

          <div className="flex-1 max-w-xl relative hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
            <Input 
              placeholder="Busca herramientas, pinturas, marcas..." 
              className="pl-10 h-11 bg-zinc-100 border-none focus-visible:ring-brand-orange"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="relative">
              <ShoppingCart size={24} />
              <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center bg-brand-orange">0</Badge>
            </Button>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu size={24} />
            </Button>
            <Button className="bg-brand-dark hover:bg-zinc-800 hidden sm:flex">
              Mi Cuenta
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero & Promotions */}
        <section className="py-8 bg-zinc-50">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <Carousel className="w-full">
                  <CarouselContent>
                    {promotions.map((promo) => (
                      <CarouselItem key={promo.id}>
                        <div className="relative h-[400px] rounded-2xl overflow-hidden group">
                          <img 
                            src={promo.image} 
                            alt={promo.name}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8 text-white">
                            <Badge className="w-fit mb-4 bg-brand-orange border-none text-white font-bold px-3 py-1">
                              OFERTA DESTACADA
                            </Badge>
                            <h2 className="text-4xl font-extrabold mb-2 tracking-tight">{promo.name}</h2>
                            <p className="text-zinc-200 mb-6 max-w-md">{promo.description}</p>
                            <div className="flex items-center gap-4">
                              <span className="text-3xl font-bold text-brand-orange">
                                ${promo.price.toLocaleString('es-AR')}
                              </span>
                              <Button className="bg-white text-brand-dark hover:bg-zinc-100 font-bold px-8">
                                Ver Producto
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious className="left-4" />
                  <CarouselNext className="right-4" />
                </Carousel>
              </div>
              
              <div className="flex flex-col gap-6">
                <Card className="flex-1 bg-brand-dark text-white border-none overflow-hidden relative group">
                  <img 
                    src="https://picsum.photos/seed/hardware-store/600/400" 
                    alt="Store" 
                    className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <CardHeader className="relative z-10">
                    <CardTitle className="text-2xl">Envíos a Domicilio</CardTitle>
                  </CardHeader>
                  <CardContent className="relative z-10">
                    <p className="text-zinc-300">Recibí tus herramientas en menos de 24hs en CABA y GBA.</p>
                  </CardContent>
                  <CardFooter className="relative z-10">
                    <Button variant="outline" className="text-white border-white hover:bg-white hover:text-brand-dark">
                      Más info
                    </Button>
                  </CardFooter>
                </Card>
                
                <Card className="flex-1 bg-brand-orange text-white border-none overflow-hidden relative group">
                  <div className="absolute top-0 right-0 p-4 opacity-20">
                    <Zap size={120} />
                  </div>
                  <CardHeader className="relative z-10">
                    <CardTitle className="text-2xl">Cuotas sin Interés</CardTitle>
                  </CardHeader>
                  <CardContent className="relative z-10">
                    <p className="text-orange-100">Hasta 6 cuotas sin interés con tarjetas seleccionadas.</p>
                  </CardContent>
                  <CardFooter className="relative z-10">
                    <Button variant="secondary" className="bg-white text-brand-orange hover:bg-zinc-100">
                      Ver Bancos
                    </Button>
                  </CardFooter>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Brand Showcase */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="flex items-end justify-between mb-10">
              <div>
                <Badge variant="outline" className="mb-2 border-brand-orange text-brand-orange font-bold">
                  MARCAS LÍDERES
                </Badge>
                <h2 className="text-4xl font-black tracking-tighter">Nuestros Aliados</h2>
              </div>
              <p className="text-zinc-500 max-w-xs hidden md:block">
                Trabajamos con las mejores marcas del mercado para garantizar resultados profesionales.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {BRANDS.map((brand) => (
                <motion.div
                  key={brand.name}
                  whileHover={{ y: -10 }}
                  className="relative group cursor-pointer"
                >
                  <div className="aspect-video rounded-2xl overflow-hidden mb-4">
                    <img 
                      src={brand.image} 
                      alt={brand.name}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <h3 className="text-2xl font-bold mb-2 flex items-center gap-2">
                    {brand.name}
                    <ChevronRight size={20} className="text-brand-orange group-hover:translate-x-1 transition-transform" />
                  </h3>
                  <p className="text-zinc-600 text-sm">{brand.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Catalog */}
        <section className="py-16 bg-zinc-50" id="catalog">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-5xl font-black tracking-tighter mb-4">Catálogo de Productos</h2>
              <p className="text-zinc-500 max-w-2xl mx-auto">
                Explora nuestra amplia variedad de productos para el hogar y la industria.
              </p>
            </div>

            <div className="flex flex-col gap-8">
              <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <Tabs 
                  value={activeCategory} 
                  onValueChange={(v) => setActiveCategory(v as Category)}
                  className="w-full md:w-auto"
                >
                  <TabsList className="bg-white border border-zinc-200 p-1 h-auto flex-wrap justify-start">
                    {CATEGORIES.map((cat) => (
                      <TabsTrigger 
                        key={cat.name} 
                        value={cat.name}
                        className="data-[state=active]:bg-brand-dark data-[state=active]:text-white px-4 py-2 rounded-md transition-all flex items-center gap-2"
                      >
                        <cat.icon size={16} />
                        {cat.name}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                </Tabs>
                
                <div className="text-sm text-zinc-500 font-medium">
                  Mostrando <span className="text-brand-dark font-bold">{filteredProducts.length}</span> productos
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <AnimatePresence mode="popLayout">
                  {filteredProducts.map((product, index) => (
                    <motion.div
                      key={product.id}
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                    >
                      <Card className="h-full flex flex-col group hover:shadow-xl transition-all duration-300 border-zinc-200 overflow-hidden">
                        <div className="relative aspect-square overflow-hidden bg-zinc-100">
                          <img 
                            src={product.image} 
                            alt={product.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            referrerPolicy="no-referrer"
                          />
                          {product.isPromotion && (
                            <Badge className="absolute top-3 left-3 bg-brand-orange border-none text-white font-bold">
                              OFERTA
                            </Badge>
                          )}
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                            <Button size="sm" className="bg-white text-brand-dark hover:bg-zinc-100 font-bold">
                              Ver Detalle
                            </Button>
                          </div>
                        </div>
                        <CardHeader className="p-4 pb-0">
                          <div className="text-xs font-bold text-brand-orange uppercase tracking-wider mb-1">
                            {product.brand}
                          </div>
                          <CardTitle className="text-lg leading-tight group-hover:text-brand-orange transition-colors">
                            {product.name}
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="p-4 pt-2 flex-1">
                          <p className="text-zinc-500 text-sm line-clamp-2">{product.description}</p>
                        </CardContent>
                        <CardFooter className="p-4 pt-0 flex items-center justify-between">
                          <div className="text-2xl font-black text-brand-dark">
                            ${product.price.toLocaleString('es-AR')}
                          </div>
                          <Button size="icon" className="rounded-full bg-brand-dark hover:bg-brand-orange transition-colors">
                            <ShoppingCart size={18} />
                          </Button>
                        </CardFooter>
                      </Card>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
              
              {filteredProducts.length === 0 && (
                <div className="py-20 text-center">
                  <Package size={48} className="mx-auto text-zinc-300 mb-4" />
                  <h3 className="text-xl font-bold text-zinc-500">No se encontraron productos</h3>
                  <p className="text-zinc-400">Intenta con otra búsqueda o categoría.</p>
                  <Button 
                    variant="link" 
                    className="text-brand-orange mt-2"
                    onClick={() => {
                      setSearchQuery('');
                      setActiveCategory('Todas');
                    }}
                  >
                    Limpiar filtros
                  </Button>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="py-20 bg-brand-dark text-white overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="grid grid-cols-12 gap-4 h-full">
              {Array.from({ length: 48 }).map((_, i) => (
                <div key={i} className="border border-white/20 aspect-square" />
              ))}
            </div>
          </div>
          
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-6">
                ¿Querés recibir nuestras <span className="text-brand-orange">ofertas semanales</span>?
              </h2>
              <p className="text-zinc-400 mb-10 text-lg">
                Suscribite a nuestro newsletter y recibí descuentos exclusivos de Plavicon, Sica, Megaflex y más.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Input 
                  placeholder="Tu correo electrónico" 
                  className="bg-zinc-800 border-zinc-700 h-14 text-lg focus-visible:ring-brand-orange"
                />
                <Button className="bg-brand-orange hover:bg-orange-600 h-14 px-10 text-lg font-bold">
                  Suscribirme
                </Button>
              </div>
              <p className="mt-4 text-xs text-zinc-500">
                Al suscribirte, aceptas nuestras políticas de privacidad y términos de servicio.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-zinc-950 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-brand-orange rounded flex items-center justify-center text-white">
                  <Hammer size={18} />
                </div>
                <h2 className="text-xl font-black tracking-tighter">
                  FERRETERÍA<span className="text-brand-orange">PRO</span>
                </h2>
              </div>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Desde 1985 brindando las mejores soluciones en ferretería, herramientas y materiales de construcción para profesionales y hobbistas.
              </p>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center cursor-pointer hover:bg-brand-orange transition-colors">
                  <Facebook size={20} />
                </div>
                <div className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center cursor-pointer hover:bg-brand-orange transition-colors">
                  <Instagram size={20} />
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-6">Categorías</h3>
              <ul className="flex flex-col gap-3 text-zinc-400 text-sm">
                <li className="hover:text-brand-orange cursor-pointer transition-colors">Herramientas Eléctricas</li>
                <li className="hover:text-brand-orange cursor-pointer transition-colors">Pinturas e Impermeabilizantes</li>
                <li className="hover:text-brand-orange cursor-pointer transition-colors">Materiales Eléctricos</li>
                <li className="hover:text-brand-orange cursor-pointer transition-colors">Construcción en Seco</li>
                <li className="hover:text-brand-orange cursor-pointer transition-colors">Plomería y Gas</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-6">Información</h3>
              <ul className="flex flex-col gap-3 text-zinc-400 text-sm">
                <li className="hover:text-brand-orange cursor-pointer transition-colors">Sobre Nosotros</li>
                <li className="hover:text-brand-orange cursor-pointer transition-colors">Sucursales</li>
                <li className="hover:text-brand-orange cursor-pointer transition-colors">Preguntas Frecuentes</li>
                <li className="hover:text-brand-orange cursor-pointer transition-colors">Términos y Condiciones</li>
                <li className="hover:text-brand-orange cursor-pointer transition-colors">Botón de Arrepentimiento</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-6">Contacto</h3>
              <ul className="flex flex-col gap-4 text-zinc-400 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin size={18} className="text-brand-orange shrink-0" />
                  <span>Av. Rivadavia 1234, Ciudad Autónoma de Buenos Aires, Argentina</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone size={18} className="text-brand-orange shrink-0" />
                  <span>0800-FERRE-PRO (33773)</span>
                </li>
                <li className="flex items-center gap-3">
                  <Droplets size={18} className="text-brand-orange shrink-0" />
                  <span>ventas@ferreteriapro.com.ar</span>
                </li>
              </ul>
            </div>
          </div>
          
          <Separator className="my-12 bg-zinc-900" />
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-zinc-500">
            <p>© 2024 Ferretería Pro. Todos los derechos reservados.</p>
            <div className="flex gap-6">
              <span>Defensa del Consumidor</span>
              <span>Política de Privacidad</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
