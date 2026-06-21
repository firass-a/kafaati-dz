"use client";

import { useState } from "react";
import Link from "next/link";
import { cartItemPrice, cartItemTitle, useAppStore } from "@/lib/store/AppProvider";
import { formations, catalogueMetiers } from "@/lib/data";
import { BadgeChip } from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { ShoppingCart, Trash2, Play, CreditCard, CheckCircle, Package } from "lucide-react";

function resolveItem(item: ReturnType<typeof useAppStore>["state"]["cart"][0]) {
  if (item.type === "formation") {
    const f = formations.find((x) => x.id === item.id);
    return { title: f?.title ?? item.id, price: f?.price ?? 0, badge: f?.badge, duration: f?.duration, instructor: f?.instructor, href: `/formations/${item.id}` };
  }
  const c = catalogueMetiers.find((x) => x.id === item.id);
  return { title: c?.title ?? item.id, price: c?.prix ?? 0, badge: c?.badge, duration: "—", instructor: "Academy CMSN", href: "/dashboard/parcours" };
}

export default function CartPage() {
  const { state, removeFromCart, simulateCart, clearCart } = useAppStore();
  const [simulated, setSimulated] = useState(false);
  const [simulatedItems, setSimulatedItems] = useState<{ title: string }[]>([]);

  const cart = state.cart;
  const total = cart.reduce((sum, item) => sum + cartItemPrice(item), 0);

  const simulate = () => {
    const titles = cart.map((item) => ({ title: cartItemTitle(item) }));
    simulateCart();
    setSimulatedItems(titles);
    setSimulated(true);
  };

  if (simulated) {
    return (
      <div className="p-6 lg:p-8 max-w-2xl mx-auto text-center">
        <div className="bg-green-50 border border-green-100 rounded-2xl p-10 mt-10">
          <CheckCircle size={56} className="text-green-500 mx-auto mb-4" />
          <h2 className="text-2xl font-black text-gray-900 mb-2">Simulation validée !</h2>
          <p className="text-gray-500 mb-2">
            Votre pré-inscription a été enregistrée avec le statut <strong>&quot;Simulation / Pré-inscription&quot;</strong>.
          </p>
          <p className="text-sm text-gray-400 mb-6">
            Le tableau de bord partenaire (ANEM, etc.) a été mis à jour. Vos badges et passeport digital restent inchangés jusqu&apos;au paiement réel.
          </p>
          <div className="bg-white rounded-xl border border-green-100 p-4 text-left mb-6">
            <div className="text-sm font-semibold text-gray-700 mb-3">Prestations pré-inscrites :</div>
            {simulatedItems.map((f) => (
              <div key={f.title} className="flex items-center gap-3 py-2">
                <CheckCircle size={16} className="text-green-500 shrink-0" />
                <span className="text-sm text-gray-700">{f.title}</span>
                <span className="ml-auto text-xs text-yellow-700 bg-yellow-100 px-2 py-0.5 rounded-full font-medium">Simulation</span>
              </div>
            ))}
          </div>
          <div className="flex gap-3 justify-center flex-wrap">
            <Link href="/admin/partners">
              <Button variant="outline">Voir dashboard partenaire</Button>
            </Link>
            <Link href="/dashboard">
              <Button variant="outline">Retour au tableau de bord</Button>
            </Link>
            <Button onClick={() => { clearCart(); setSimulated(false); }}>Vider le panier</Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8 max-w-4xl mx-auto">
      <h1 className="text-xl font-black text-gray-900 mb-6 flex items-center gap-2">
        <ShoppingCart size={22} className="text-[#047857]" />
        Mon Panier
      </h1>

      {cart.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <Package size={48} className="mx-auto mb-4 opacity-40" />
          <p className="text-lg font-medium text-gray-600">Votre panier est vide</p>
          <p className="text-sm mt-1 mb-6">Explorez nos formations ou votre parcours chercheur d&apos;emploi</p>
          <div className="flex gap-3 justify-center flex-wrap">
            <Link href="/formations"><Button>Explorer les formations</Button></Link>
            <Link href="/dashboard/parcours"><Button variant="outline">Mon parcours</Button></Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item, index) => {
              const info = resolveItem(item);
              return (
                <div key={`${item.type}-${item.id}-${index}`} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 flex gap-4">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#047857] to-emerald-800 flex items-center justify-center text-white font-bold text-xl shrink-0">
                    {item.type === "catalogue" ? "📋" : "📘"}
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link href={info.href} className="font-semibold text-gray-900 hover:text-[#047857] text-sm">
                      {info.title}
                    </Link>
                    <div className="text-xs text-gray-400 mt-0.5">{info.instructor} · {info.duration}</div>
                    <div className="flex items-center gap-2 mt-2">
                      <BadgeChip level={info.badge!} />
                      {item.type === "catalogue" && (
                        <span className="text-xs text-gray-400">Catalogue métier</span>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <span className="font-bold text-gray-900 text-sm">{info.price.toLocaleString("fr-DZ")} DA</span>
                    <button type="button" onClick={() => removeFromCart(index)} className="text-gray-400 hover:text-red-500 transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 h-fit sticky top-6">
            <h2 className="font-bold text-gray-900 mb-4">Récapitulatif</h2>
            <div className="space-y-2 text-sm mb-4">
              {cart.map((item, index) => (
                <div key={index} className="flex justify-between text-gray-600">
                  <span className="truncate mr-2">{cartItemTitle(item)}</span>
                  <span className="shrink-0 font-medium">{cartItemPrice(item).toLocaleString("fr-DZ")} DA</span>
                </div>
              ))}
            </div>
            <div className="border-t border-gray-100 pt-3 flex justify-between font-black text-gray-900">
              <span>Total</span>
              <span>{total.toLocaleString("fr-DZ")} DA</span>
            </div>

            <div className="mt-5 space-y-3">
              <Button className="w-full flex items-center gap-2 justify-center" size="md" disabled>
                <CreditCard size={16} /> Passer commande
              </Button>
              <Button variant="outline" className="w-full flex items-center gap-2 justify-center" size="md" onClick={simulate}>
                <Play size={16} /> Simuler l&apos;inscription
              </Button>
            </div>

            <div className="mt-4 p-3 bg-yellow-50 border border-yellow-100 rounded-lg text-xs text-yellow-800">
              <strong>Mode simulation :</strong> aucun paiement réel. Le tableau de bord partenaire sera mis à jour avec le statut &quot;simulation&quot;.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
