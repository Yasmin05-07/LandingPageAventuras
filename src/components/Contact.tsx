import React, { useState } from "react";
import { Mail, MapPin, GraduationCap, Send, CheckCircle2 } from "lucide-react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db, OperationType, handleFirestoreError } from "../firebase";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      await addDoc(collection(db, "messages"), {
        ...formData,
        createdAt: serverTimestamp(),
      });

      setIsSuccess(true);
      const savedName = formData.name;
      const savedEmail = formData.email;
      const savedMsg = formData.message;

      setFormData({ name: "", email: "", message: "" });

      const subject = encodeURIComponent(`Nuevo mensaje de ${savedName}`);
      const body = encodeURIComponent(
        `Nombre: ${savedName}\nEmail: ${savedEmail}\n\nMensaje: ${savedMsg}`,
      );

      setTimeout(() => {
        window.location.href = `mailto:aventuraspoliglotas@gmail.com?subject=${subject}&body=${body}`;
      }, 500);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, "messages");
      setError("Error al procesar el mensaje.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contacto" className="py-20">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-slate-800/40 p-8 md:p-12 rounded-[2.5rem] border-2 border-white/20 shadow-2xl relative min-h-100 flex flex-col justify-center">
          {isSuccess ? (
            <div className="text-center space-y-6 animate-in fade-in zoom-in duration-500">
              <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/10">
                <CheckCircle2 className="text-emerald-400 w-12 h-12" />
              </div>
              <div className="space-y-2">
                <h3 className="text-3xl font-bold text-white">
                  ¡Mensaje Recibido!
                </h3>
                <p className="text-gray-400">
                  Tus datos se guardaron correctamente en la base de datos.
                </p>
                <p className="text-xs text-blue-400 italic">
                  Se está abriendo tu aplicación de correo para el envío
                  final...
                </p>
              </div>
              <button
                onClick={() => setIsSuccess(false)}
                className="bg-slate-700 hover:bg-slate-600 text-white px-8 py-2 rounded-xl transition-all font-semibold"
              >
                Redactar otro
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <h2 className="text-3xl font-bold text-white mb-4 text-center">
                Contáctanos
              </h2>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase ml-1">
                    Nombre
                  </label>
                  <input
                    required
                    className="w-full bg-slate-900/50 border-2 border-white/20 rounded-2xl p-4 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all placeholder:text-gray-700"
                    placeholder="Tu nombre"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase ml-1">
                    Email
                  </label>
                  <input
                    required
                    type="email"
                    className="w-full bg-slate-900/50 border-2 border-white/20 rounded-2xl p-4 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all placeholder:text-gray-700"
                    placeholder="correo@ejemplo.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase ml-1">
                  Tu consulta
                </label>
                <textarea
                  required
                  rows={4}
                  className="w-full bg-slate-900/50 border-2 border-white/20 rounded-2xl p-4 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all placeholder:text-gray-700"
                  placeholder="¿En qué podemos ayudarte con Aventuras Políglotas?"
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                ></textarea>
              </div>

              {error && (
                <p className="text-red-400 text-sm bg-red-400/10 p-3 rounded-lg border border-red-400/20">
                  {error}
                </p>
              )}

              <button
                disabled={isSubmitting}
                className="w-full bg-blue-600 hover:bg-blue-500 py-4 rounded-2xl font-black text-white text-lg transition-all active:scale-[0.98] shadow-xl shadow-blue-900/20 disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <>
                    <Send className="w-5 h-5" /> ENVIAR MENSAJE
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;
