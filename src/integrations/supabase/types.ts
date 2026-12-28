export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.15"
  }
  public: {
    Tables: {
      app_configuracoes: {
        Row: {
          categoria: string | null
          chave: string
          created_at: string
          id: string
          sensibilidade: string
          updated_at: string
          updated_by: string | null
          valor: Json | null
        }
        Insert: {
          categoria?: string | null
          chave: string
          created_at?: string
          id?: string
          sensibilidade?: string
          updated_at?: string
          updated_by?: string | null
          valor?: Json | null
        }
        Update: {
          categoria?: string | null
          chave?: string
          created_at?: string
          id?: string
          sensibilidade?: string
          updated_at?: string
          updated_by?: string | null
          valor?: Json | null
        }
        Relationships: []
      }
      apresentacao_cadencia: {
        Row: {
          ativo: boolean
          created_at: string
          created_by: string | null
          destinatarios_emails: string[]
          dia_do_mes: number
          exigir_revisao: boolean
          id: string
          modo_geracao: string
          nome: string
          observacoes: string | null
          template_id: string | null
          ultima_execucao_em: string | null
          ultima_execucao_geracao_id: string | null
          ultima_execucao_status: string | null
          updated_at: string
        }
        Insert: {
          ativo?: boolean
          created_at?: string
          created_by?: string | null
          destinatarios_emails?: string[]
          dia_do_mes?: number
          exigir_revisao?: boolean
          id?: string
          modo_geracao?: string
          nome: string
          observacoes?: string | null
          template_id?: string | null
          ultima_execucao_em?: string | null
          ultima_execucao_geracao_id?: string | null
          ultima_execucao_status?: string | null
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          created_by?: string | null
          destinatarios_emails?: string[]
          dia_do_mes?: number
          exigir_revisao?: boolean
          id?: string
          modo_geracao?: string
          nome?: string
          observacoes?: string | null
          template_id?: string | null
          ultima_execucao_em?: string | null
          ultima_execucao_geracao_id?: string | null
          ultima_execucao_status?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "apresentacao_cadencia_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "apresentacao_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      apresentacao_comentarios: {
        Row: {
          comentario_automatico: string | null
          comentario_editado: string | null
          comentario_status: string
          created_at: string
          geracao_id: string
          id: string
          ordem: number
          origem: string | null
          prioridade: number
          slide_codigo: string
          tags_json: Json | null
          titulo: string | null
          updated_at: string
        }
        Insert: {
          comentario_automatico?: string | null
          comentario_editado?: string | null
          comentario_status?: string
          created_at?: string
          geracao_id: string
          id?: string
          ordem?: number
          origem?: string | null
          prioridade?: number
          slide_codigo: string
          tags_json?: Json | null
          titulo?: string | null
          updated_at?: string
        }
        Update: {
          comentario_automatico?: string | null
          comentario_editado?: string | null
          comentario_status?: string
          created_at?: string
          geracao_id?: string
          id?: string
          ordem?: number
          origem?: string | null
          prioridade?: number
          slide_codigo?: string
          tags_json?: Json | null
          titulo?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "apresentacao_comentarios_geracao_id_fkey"
            columns: ["geracao_id"]
            isOneToOne: false
            referencedRelation: "apresentacao_geracoes"
            referencedColumns: ["id"]
          },
        ]
      }
      apresentacao_geracoes: {
        Row: {
          aprovado_em: string | null
          aprovado_por: string | null
          arquivo_path: string | null
          cadencia_id: string | null
          competencia: string | null
          competencia_final: string | null
          competencia_inicial: string | null
          created_at: string
          data_origem_json: Json | null
          empresa_id: string | null
          fechamento_id_final: string | null
          fechamento_id_inicial: string | null
          gerado_em: string
          gerado_por: string | null
          hash_geracao: string | null
          id: string
          is_final: boolean
          modo_geracao: string | null
          observacoes: string | null
          parametros_json: Json | null
          slide_config_json: Json | null
          slides_json: Json | null
          status: string
          status_editorial: string
          template_id: string | null
          total_slides: number | null
          updated_at: string
          versao: string | null
        }
        Insert: {
          aprovado_em?: string | null
          aprovado_por?: string | null
          arquivo_path?: string | null
          cadencia_id?: string | null
          competencia?: string | null
          competencia_final?: string | null
          competencia_inicial?: string | null
          created_at?: string
          data_origem_json?: Json | null
          empresa_id?: string | null
          fechamento_id_final?: string | null
          fechamento_id_inicial?: string | null
          gerado_em?: string
          gerado_por?: string | null
          hash_geracao?: string | null
          id?: string
          is_final?: boolean
          modo_geracao?: string | null
          observacoes?: string | null
          parametros_json?: Json | null
          slide_config_json?: Json | null
          slides_json?: Json | null
          status?: string
          status_editorial?: string
          template_id?: string | null
          total_slides?: number | null
          updated_at?: string
          versao?: string | null
        }
        Update: {
          aprovado_em?: string | null
          aprovado_por?: string | null
          arquivo_path?: string | null
          cadencia_id?: string | null
          competencia?: string | null
          competencia_final?: string | null
          competencia_inicial?: string | null
          created_at?: string
          data_origem_json?: Json | null
          empresa_id?: string | null
          fechamento_id_final?: string | null
          fechamento_id_inicial?: string | null
          gerado_em?: string
          gerado_por?: string | null
          hash_geracao?: string | null
          id?: string
          is_final?: boolean
          modo_geracao?: string | null
          observacoes?: string | null
          parametros_json?: Json | null
          slide_config_json?: Json | null
          slides_json?: Json | null
          status?: string
          status_editorial?: string
          template_id?: string | null
          total_slides?: number | null
          updated_at?: string
          versao?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "apresentacao_geracoes_cadencia_id_fkey"
            columns: ["cadencia_id"]
            isOneToOne: false
            referencedRelation: "apresentacao_cadencia"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "apresentacao_geracoes_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "apresentacao_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      apresentacao_preferencias: {
        Row: {
          created_at: string
          exigir_revisao_padrao: boolean
          id: string
          ultima_competencia_final: string | null
          ultima_competencia_inicial: string | null
          ultimo_modo_geracao: string | null
          ultimo_template_id: string | null
          ultimos_slides_codigos: string[]
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          exigir_revisao_padrao?: boolean
          id?: string
          ultima_competencia_final?: string | null
          ultima_competencia_inicial?: string | null
          ultimo_modo_geracao?: string | null
          ultimo_template_id?: string | null
          ultimos_slides_codigos?: string[]
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          exigir_revisao_padrao?: boolean
          id?: string
          ultima_competencia_final?: string | null
          ultima_competencia_inicial?: string | null
          ultimo_modo_geracao?: string | null
          ultimo_template_id?: string | null
          ultimos_slides_codigos?: string[]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      apresentacao_slide_telemetria: {
        Row: {
          acao: string
          created_at: string
          geracao_id: string | null
          id: string
          slide_codigo: string
          user_id: string | null
        }
        Insert: {
          acao: string
          created_at?: string
          geracao_id?: string | null
          id?: string
          slide_codigo: string
          user_id?: string | null
        }
        Update: {
          acao?: string
          created_at?: string
          geracao_id?: string | null
          id?: string
          slide_codigo?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "apresentacao_slide_telemetria_geracao_id_fkey"
            columns: ["geracao_id"]
            isOneToOne: false
            referencedRelation: "apresentacao_geracoes"
            referencedColumns: ["id"]
          },
        ]
      }
      apresentacao_templates: {
        Row: {
          arquivo_path: string | null
          ativo: boolean
          codigo: string
          config_json: Json | null
          created_at: string
          descricao: string | null
          id: string
          nome: string
          updated_at: string
          versao: string
        }
        Insert: {
          arquivo_path?: string | null
          ativo?: boolean
          codigo: string
          config_json?: Json | null
          created_at?: string
          descricao?: string | null
          id?: string
          nome: string
          updated_at?: string
          versao: string
        }
        Update: {
          arquivo_path?: string | null
          ativo?: boolean
          codigo?: string
          config_json?: Json | null
          created_at?: string
          descricao?: string | null
          id?: string
          nome?: string
          updated_at?: string
          versao?: string
        }
        Relationships: []
      }
      apuracoes_societarias: {
        Row: {
          ajustes: number
          bonus_total: number
          competencia: string
          created_at: string
          created_by: string | null
          fechado_em: string | null
          fechado_por: string | null
          fechamento_mensal_id: string | null
          id: string
          lucro_base: number
          lucro_distribuivel: number
          observacoes: string | null
          pro_labore_total: number
          status: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          ajustes?: number
          bonus_total?: number
          competencia: string
          created_at?: string
          created_by?: string | null
          fechado_em?: string | null
          fechado_por?: string | null
          fechamento_mensal_id?: string | null
          id?: string
          lucro_base?: number
          lucro_distribuivel?: number
          observacoes?: string | null
          pro_labore_total?: number
          status?: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          ajustes?: number
          bonus_total?: number
          competencia?: string
          created_at?: string
          created_by?: string | null
          fechado_em?: string | null
          fechado_por?: string | null
          fechamento_mensal_id?: string | null
          id?: string
          lucro_base?: number
          lucro_distribuivel?: number
          observacoes?: string | null
          pro_labore_total?: number
          status?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "apuracoes_societarias_fechamento_mensal_id_fkey"
            columns: ["fechamento_mensal_id"]
            isOneToOne: false
            referencedRelation: "fechamentos_mensais"
            referencedColumns: ["id"]
          },
        ]
      }
      apuracoes_societarias_itens: {
        Row: {
          apuracao_id: string
          bonus_calculado: number
          created_at: string
          direito_teorico: number
          distribuicao_calculada: number
          id: string
          observacoes: string | null
          percentual_aplicado: number
          pro_labore_calculado: number
          retirado_no_periodo: number
          saldo_disponivel: number
          socio_id: string
          updated_at: string
        }
        Insert: {
          apuracao_id: string
          bonus_calculado?: number
          created_at?: string
          direito_teorico?: number
          distribuicao_calculada?: number
          id?: string
          observacoes?: string | null
          percentual_aplicado?: number
          pro_labore_calculado?: number
          retirado_no_periodo?: number
          saldo_disponivel?: number
          socio_id: string
          updated_at?: string
        }
        Update: {
          apuracao_id?: string
          bonus_calculado?: number
          created_at?: string
          direito_teorico?: number
          distribuicao_calculada?: number
          id?: string
          observacoes?: string | null
          percentual_aplicado?: number
          pro_labore_calculado?: number
          retirado_no_periodo?: number
          saldo_disponivel?: number
          socio_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "apuracoes_societarias_itens_apuracao_id_fkey"
            columns: ["apuracao_id"]
            isOneToOne: false
            referencedRelation: "apuracoes_societarias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "apuracoes_societarias_itens_socio_id_fkey"
            columns: ["socio_id"]
            isOneToOne: false
            referencedRelation: "socios"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_dups_lancamentos: {
        Row: {
          classificacao: string
          cliente_id: string | null
          created_at: string
          data_vencimento: string
          fornecedor_id: string | null
          grupo_hash: string
          id: string
          ids: string[]
          ids_a_remover: string[]
          ids_baixados: string[]
          motivo: string | null
          origem_ref: string | null
          parcela_numero: number | null
          resolved_at: string | null
          resolved_by: string | null
          status: string
          tipo: string
          valor: number
        }
        Insert: {
          classificacao: string
          cliente_id?: string | null
          created_at?: string
          data_vencimento: string
          fornecedor_id?: string | null
          grupo_hash: string
          id?: string
          ids: string[]
          ids_a_remover?: string[]
          ids_baixados?: string[]
          motivo?: string | null
          origem_ref?: string | null
          parcela_numero?: number | null
          resolved_at?: string | null
          resolved_by?: string | null
          status?: string
          tipo: string
          valor: number
        }
        Update: {
          classificacao?: string
          cliente_id?: string | null
          created_at?: string
          data_vencimento?: string
          fornecedor_id?: string | null
          grupo_hash?: string
          id?: string
          ids?: string[]
          ids_a_remover?: string[]
          ids_baixados?: string[]
          motivo?: string | null
          origem_ref?: string | null
          parcela_numero?: number | null
          resolved_at?: string | null
          resolved_by?: string | null
          status?: string
          tipo?: string
          valor?: number
        }
        Relationships: []
      }
      auditoria_logs: {
        Row: {
          acao: string
          created_at: string
          dados_anteriores: Json | null
          dados_novos: Json | null
          id: string
          ip_address: string | null
          registro_id: string | null
          tabela: string
          usuario_id: string | null
        }
        Insert: {
          acao: string
          created_at?: string
          dados_anteriores?: Json | null
          dados_novos?: Json | null
          id?: string
          ip_address?: string | null
          registro_id?: string | null
          tabela: string
          usuario_id?: string | null
        }
        Update: {
          acao?: string
          created_at?: string
          dados_anteriores?: Json | null
          dados_novos?: Json | null
          id?: string
          ip_address?: string | null
          registro_id?: string | null
          tabela?: string
          usuario_id?: string | null
        }
        Relationships: []
      }
      bancos: {
        Row: {
          ativo: boolean
          created_at: string
          fornecedor_id: string | null
          id: string
          nome: string
          tipo: string | null
        }
        Insert: {
          ativo?: boolean
          created_at?: string
          fornecedor_id?: string | null
          id?: string
          nome: string
          tipo?: string | null
        }
        Update: {
          ativo?: boolean
          created_at?: string
          fornecedor_id?: string | null
          id?: string
          nome?: string
          tipo?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "bancos_fornecedor_id_fkey"
            columns: ["fornecedor_id"]
            isOneToOne: false
            referencedRelation: "fornecedores"
            referencedColumns: ["id"]
          },
        ]
      }
      budgets_mensais: {
        Row: {
          categoria: string
          centro_custo_id: string | null
          competencia: string
          created_at: string
          created_by: string | null
          empresa_id: string
          id: string
          observacoes: string | null
          updated_at: string
          valor: number
        }
        Insert: {
          categoria: string
          centro_custo_id?: string | null
          competencia: string
          created_at?: string
          created_by?: string | null
          empresa_id?: string
          id?: string
          observacoes?: string | null
          updated_at?: string
          valor?: number
        }
        Update: {
          categoria?: string
          centro_custo_id?: string | null
          competencia?: string
          created_at?: string
          created_by?: string | null
          empresa_id?: string
          id?: string
          observacoes?: string | null
          updated_at?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "budgets_mensais_centro_custo_id_fkey"
            columns: ["centro_custo_id"]
            isOneToOne: false
            referencedRelation: "centros_custo"
            referencedColumns: ["id"]
          },
        ]
      }
      cadastros_pendencias_migracao: {
        Row: {
          campo: string | null
          created_at: string
          entidade: string
          entidade_id: string | null
          id: string
          motivo: string
          valor_origem: string | null
        }
        Insert: {
          campo?: string | null
          created_at?: string
          entidade: string
          entidade_id?: string | null
          id?: string
          motivo: string
          valor_origem?: string | null
        }
        Update: {
          campo?: string | null
          created_at?: string
          entidade?: string
          entidade_id?: string | null
          id?: string
          motivo?: string
          valor_origem?: string | null
        }
        Relationships: []
      }
      caixa_movimentos: {
        Row: {
          conta_bancaria_id: string | null
          created_at: string
          descricao: string | null
          forma_pagamento: string | null
          id: string
          saldo_anterior: number | null
          saldo_atual: number | null
          tipo: string
          valor: number
        }
        Insert: {
          conta_bancaria_id?: string | null
          created_at?: string
          descricao?: string | null
          forma_pagamento?: string | null
          id?: string
          saldo_anterior?: number | null
          saldo_atual?: number | null
          tipo: string
          valor: number
        }
        Update: {
          conta_bancaria_id?: string | null
          created_at?: string
          descricao?: string | null
          forma_pagamento?: string | null
          id?: string
          saldo_anterior?: number | null
          saldo_atual?: number | null
          tipo?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "caixa_movimentos_conta_bancaria_id_fkey"
            columns: ["conta_bancaria_id"]
            isOneToOne: false
            referencedRelation: "contas_bancarias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "caixa_movimentos_conta_bancaria_id_fkey"
            columns: ["conta_bancaria_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_bancos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "caixa_movimentos_conta_bancaria_id_fkey"
            columns: ["conta_bancaria_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_bancos_saldo"
            referencedColumns: ["id"]
          },
        ]
      }
      cartao_fatura_lancamentos: {
        Row: {
          cartao_fatura_id: string
          categoria_sugerida: string | null
          conta_contabil_sugerida_id: string | null
          created_at: string
          data_compra: string
          descricao: string
          empresa_id: string
          estabelecimento: string | null
          fornecedor_sugerido_id: string | null
          hash: string
          id: string
          lancamento_id: string | null
          parcela_atual: number | null
          parcela_total: number | null
          status: string
          updated_at: string
          valor: number
        }
        Insert: {
          cartao_fatura_id: string
          categoria_sugerida?: string | null
          conta_contabil_sugerida_id?: string | null
          created_at?: string
          data_compra: string
          descricao: string
          empresa_id?: string
          estabelecimento?: string | null
          fornecedor_sugerido_id?: string | null
          hash: string
          id?: string
          lancamento_id?: string | null
          parcela_atual?: number | null
          parcela_total?: number | null
          status?: string
          updated_at?: string
          valor: number
        }
        Update: {
          cartao_fatura_id?: string
          categoria_sugerida?: string | null
          conta_contabil_sugerida_id?: string | null
          created_at?: string
          data_compra?: string
          descricao?: string
          empresa_id?: string
          estabelecimento?: string | null
          fornecedor_sugerido_id?: string | null
          hash?: string
          id?: string
          lancamento_id?: string | null
          parcela_atual?: number | null
          parcela_total?: number | null
          status?: string
          updated_at?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "cartao_fatura_lancamentos_cartao_fatura_id_fkey"
            columns: ["cartao_fatura_id"]
            isOneToOne: false
            referencedRelation: "cartao_faturas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cartao_fatura_lancamentos_conta_contabil_sugerida_id_fkey"
            columns: ["conta_contabil_sugerida_id"]
            isOneToOne: false
            referencedRelation: "contas_contabeis"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cartao_fatura_lancamentos_fornecedor_sugerido_id_fkey"
            columns: ["fornecedor_sugerido_id"]
            isOneToOne: false
            referencedRelation: "fornecedores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cartao_fatura_lancamentos_lancamento_id_fkey"
            columns: ["lancamento_id"]
            isOneToOne: false
            referencedRelation: "financeiro_lancamentos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cartao_fatura_lancamentos_lancamento_id_fkey"
            columns: ["lancamento_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_aging_cp"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cartao_fatura_lancamentos_lancamento_id_fkey"
            columns: ["lancamento_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_aging_cr"
            referencedColumns: ["id"]
          },
        ]
      }
      cartao_faturas: {
        Row: {
          cartao_id: string
          competencia: string
          created_at: string
          data_abertura: string | null
          data_fechamento: string
          data_vencimento: string
          empresa_id: string
          id: string
          observacoes: string | null
          origem: string
          status: string
          updated_at: string
          valor_total: number
        }
        Insert: {
          cartao_id: string
          competencia: string
          created_at?: string
          data_abertura?: string | null
          data_fechamento: string
          data_vencimento: string
          empresa_id?: string
          id?: string
          observacoes?: string | null
          origem?: string
          status?: string
          updated_at?: string
          valor_total?: number
        }
        Update: {
          cartao_id?: string
          competencia?: string
          created_at?: string
          data_abertura?: string | null
          data_fechamento?: string
          data_vencimento?: string
          empresa_id?: string
          id?: string
          observacoes?: string | null
          origem?: string
          status?: string
          updated_at?: string
          valor_total?: number
        }
        Relationships: [
          {
            foreignKeyName: "cartao_faturas_cartao_id_fkey"
            columns: ["cartao_id"]
            isOneToOne: false
            referencedRelation: "cartoes_credito"
            referencedColumns: ["id"]
          },
        ]
      }
      cartao_importacao_lotes: {
        Row: {
          created_at: string
          criado_por: string | null
          desfeito_em: string | null
          empresa_id: string
          faturas_atualizadas: string[]
          faturas_criadas: string[]
          id: string
          resumo: Json
          updated_at: string
          vinculos: Json
        }
        Insert: {
          created_at?: string
          criado_por?: string | null
          desfeito_em?: string | null
          empresa_id?: string
          faturas_atualizadas?: string[]
          faturas_criadas?: string[]
          id?: string
          resumo?: Json
          updated_at?: string
          vinculos?: Json
        }
        Update: {
          created_at?: string
          criado_por?: string | null
          desfeito_em?: string | null
          empresa_id?: string
          faturas_atualizadas?: string[]
          faturas_criadas?: string[]
          id?: string
          resumo?: Json
          updated_at?: string
          vinculos?: Json
        }
        Relationships: []
      }
      cartoes_credito: {
        Row: {
          ativo: boolean
          banco_id: string | null
          bandeira: string | null
          created_at: string
          dia_fechamento: number
          dia_vencimento: number
          empresa_id: string
          id: string
          limite: number | null
          nome: string
          observacoes: string | null
          ultimos4: string | null
          updated_at: string
        }
        Insert: {
          ativo?: boolean
          banco_id?: string | null
          bandeira?: string | null
          created_at?: string
          dia_fechamento: number
          dia_vencimento: number
          empresa_id?: string
          id?: string
          limite?: number | null
          nome: string
          observacoes?: string | null
          ultimos4?: string | null
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          banco_id?: string | null
          bandeira?: string | null
          created_at?: string
          dia_fechamento?: number
          dia_vencimento?: number
          empresa_id?: string
          id?: string
          limite?: number | null
          nome?: string
          observacoes?: string | null
          ultimos4?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "cartoes_credito_banco_id_fkey"
            columns: ["banco_id"]
            isOneToOne: false
            referencedRelation: "bancos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cartoes_credito_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
      centros_custo: {
        Row: {
          ativo: boolean
          codigo: string
          created_at: string
          descricao: string
          id: string
          responsavel: string | null
          updated_at: string
        }
        Insert: {
          ativo?: boolean
          codigo: string
          created_at?: string
          descricao: string
          id?: string
          responsavel?: string | null
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          codigo?: string
          created_at?: string
          descricao?: string
          id?: string
          responsavel?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      cliente_registros_comunicacao: {
        Row: {
          assunto: string | null
          cliente_id: string
          conteudo: string | null
          created_at: string
          data_hora: string | null
          data_registro: string
          id: string
          responsavel_id: string | null
          responsavel_nome: string | null
          retorno_previsto: string | null
          status: string
          tipo: string | null
        }
        Insert: {
          assunto?: string | null
          cliente_id: string
          conteudo?: string | null
          created_at?: string
          data_hora?: string | null
          data_registro?: string
          id?: string
          responsavel_id?: string | null
          responsavel_nome?: string | null
          retorno_previsto?: string | null
          status?: string
          tipo?: string | null
        }
        Update: {
          assunto?: string | null
          cliente_id?: string
          conteudo?: string | null
          created_at?: string
          data_hora?: string | null
          data_registro?: string
          id?: string
          responsavel_id?: string | null
          responsavel_nome?: string | null
          retorno_previsto?: string | null
          status?: string
          tipo?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "cliente_registros_comunicacao_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
        ]
      }
      cliente_transportadoras: {
        Row: {
          ativo: boolean
          cliente_id: string
          created_at: string
          id: string
          modalidade: string | null
          prazo_medio: string | null
          prioridade: number | null
          transportadora_id: string
        }
        Insert: {
          ativo?: boolean
          cliente_id: string
          created_at?: string
          id?: string
          modalidade?: string | null
          prazo_medio?: string | null
          prioridade?: number | null
          transportadora_id: string
        }
        Update: {
          ativo?: boolean
          cliente_id?: string
          created_at?: string
          id?: string
          modalidade?: string | null
          prazo_medio?: string | null
          prioridade?: number | null
          transportadora_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "cliente_transportadoras_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cliente_transportadoras_transportadora_id_fkey"
            columns: ["transportadora_id"]
            isOneToOne: false
            referencedRelation: "transportadoras"
            referencedColumns: ["id"]
          },
        ]
      }
      clientes: {
        Row: {
          ativo: boolean
          bairro: string | null
          caixa_postal: string | null
          celular: string | null
          cep: string | null
          cidade: string | null
          codigo_ibge_municipio: string | null
          codigo_legado: string | null
          complemento: string | null
          consentimento_lgpd_em: string | null
          contato: string | null
          cpf_cnpj: string | null
          created_at: string
          deleted_at: string | null
          deleted_by: string | null
          email: string | null
          empresa_id: string
          forma_pagamento_id: string | null
          forma_pagamento_padrao: string | null
          grupo_economico_id: string | null
          id: string
          inscricao_estadual: string | null
          limite_credito: number | null
          logradouro: string | null
          motivo_inativacao: string | null
          municipio_nome: string | null
          nome_fantasia: string | null
          nome_razao_social: string
          numero: string | null
          observacoes: string | null
          pais: string | null
          prazo_padrao: number | null
          prazo_preferencial: number | null
          telefone: string | null
          tipo_pessoa: string
          tipo_relacao_grupo: string | null
          uf: string | null
          updated_at: string
        }
        Insert: {
          ativo?: boolean
          bairro?: string | null
          caixa_postal?: string | null
          celular?: string | null
          cep?: string | null
          cidade?: string | null
          codigo_ibge_municipio?: string | null
          codigo_legado?: string | null
          complemento?: string | null
          consentimento_lgpd_em?: string | null
          contato?: string | null
          cpf_cnpj?: string | null
          created_at?: string
          deleted_at?: string | null
          deleted_by?: string | null
          email?: string | null
          empresa_id?: string
          forma_pagamento_id?: string | null
          forma_pagamento_padrao?: string | null
          grupo_economico_id?: string | null
          id?: string
          inscricao_estadual?: string | null
          limite_credito?: number | null
          logradouro?: string | null
          motivo_inativacao?: string | null
          municipio_nome?: string | null
          nome_fantasia?: string | null
          nome_razao_social: string
          numero?: string | null
          observacoes?: string | null
          pais?: string | null
          prazo_padrao?: number | null
          prazo_preferencial?: number | null
          telefone?: string | null
          tipo_pessoa?: string
          tipo_relacao_grupo?: string | null
          uf?: string | null
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          bairro?: string | null
          caixa_postal?: string | null
          celular?: string | null
          cep?: string | null
          cidade?: string | null
          codigo_ibge_municipio?: string | null
          codigo_legado?: string | null
          complemento?: string | null
          consentimento_lgpd_em?: string | null
          contato?: string | null
          cpf_cnpj?: string | null
          created_at?: string
          deleted_at?: string | null
          deleted_by?: string | null
          email?: string | null
          empresa_id?: string
          forma_pagamento_id?: string | null
          forma_pagamento_padrao?: string | null
          grupo_economico_id?: string | null
          id?: string
          inscricao_estadual?: string | null
          limite_credito?: number | null
          logradouro?: string | null
          motivo_inativacao?: string | null
          municipio_nome?: string | null
          nome_fantasia?: string | null
          nome_razao_social?: string
          numero?: string | null
          observacoes?: string | null
          pais?: string | null
          prazo_padrao?: number | null
          prazo_preferencial?: number | null
          telefone?: string | null
          tipo_pessoa?: string
          tipo_relacao_grupo?: string | null
          uf?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "clientes_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "clientes_forma_pagamento_id_fkey"
            columns: ["forma_pagamento_id"]
            isOneToOne: false
            referencedRelation: "formas_pagamento"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "clientes_grupo_economico_id_fkey"
            columns: ["grupo_economico_id"]
            isOneToOne: false
            referencedRelation: "grupos_economicos"
            referencedColumns: ["id"]
          },
        ]
      }
      clientes_enderecos_entrega: {
        Row: {
          ativo: boolean
          bairro: string | null
          cep: string | null
          cidade: string | null
          cliente_id: string
          complemento: string | null
          contato: string | null
          created_at: string
          id: string
          identificacao: string
          logradouro: string | null
          numero: string | null
          observacoes: string | null
          principal: boolean
          telefone: string | null
          uf: string | null
          updated_at: string
        }
        Insert: {
          ativo?: boolean
          bairro?: string | null
          cep?: string | null
          cidade?: string | null
          cliente_id: string
          complemento?: string | null
          contato?: string | null
          created_at?: string
          id?: string
          identificacao?: string
          logradouro?: string | null
          numero?: string | null
          observacoes?: string | null
          principal?: boolean
          telefone?: string | null
          uf?: string | null
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          bairro?: string | null
          cep?: string | null
          cidade?: string | null
          cliente_id?: string
          complemento?: string | null
          contato?: string | null
          created_at?: string
          id?: string
          identificacao?: string
          logradouro?: string | null
          numero?: string | null
          observacoes?: string | null
          principal?: boolean
          telefone?: string | null
          uf?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "clientes_enderecos_entrega_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
        ]
      }
      comentarios: {
        Row: {
          created_at: string
          entidade_id: string
          entidade_tipo: string
          id: string
          texto: string
          updated_at: string
          usuario_id: string
        }
        Insert: {
          created_at?: string
          entidade_id: string
          entidade_tipo: string
          id?: string
          texto: string
          updated_at?: string
          usuario_id: string
        }
        Update: {
          created_at?: string
          entidade_id?: string
          entidade_tipo?: string
          id?: string
          texto?: string
          updated_at?: string
          usuario_id?: string
        }
        Relationships: []
      }
      compras: {
        Row: {
          ativo: boolean
          created_at: string
          data_compra: string | null
          data_entrega_prevista: string | null
          data_entrega_real: string | null
          empresa_id: string
          fornecedor_id: string | null
          frete_valor: number | null
          id: string
          impostos_valor: number | null
          numero: string | null
          observacoes: string | null
          pedido_compra_id: string | null
          status: string | null
          updated_at: string
          valor_produtos: number | null
          valor_total: number | null
        }
        Insert: {
          ativo?: boolean
          created_at?: string
          data_compra?: string | null
          data_entrega_prevista?: string | null
          data_entrega_real?: string | null
          empresa_id?: string
          fornecedor_id?: string | null
          frete_valor?: number | null
          id?: string
          impostos_valor?: number | null
          numero?: string | null
          observacoes?: string | null
          pedido_compra_id?: string | null
          status?: string | null
          updated_at?: string
          valor_produtos?: number | null
          valor_total?: number | null
        }
        Update: {
          ativo?: boolean
          created_at?: string
          data_compra?: string | null
          data_entrega_prevista?: string | null
          data_entrega_real?: string | null
          empresa_id?: string
          fornecedor_id?: string | null
          frete_valor?: number | null
          id?: string
          impostos_valor?: number | null
          numero?: string | null
          observacoes?: string | null
          pedido_compra_id?: string | null
          status?: string | null
          updated_at?: string
          valor_produtos?: number | null
          valor_total?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "compras_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compras_fornecedor_id_fkey"
            columns: ["fornecedor_id"]
            isOneToOne: false
            referencedRelation: "fornecedores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_compras_pedido_compra"
            columns: ["pedido_compra_id"]
            isOneToOne: false
            referencedRelation: "pedidos_compra"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_compras_pedido_compra"
            columns: ["pedido_compra_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_compras"
            referencedColumns: ["pedido_id"]
          },
          {
            foreignKeyName: "fk_compras_pedido_compra"
            columns: ["pedido_compra_id"]
            isOneToOne: false
            referencedRelation: "vw_recebimentos_consolidado"
            referencedColumns: ["pedido_compra_id"]
          },
        ]
      }
      compras_itens: {
        Row: {
          compra_id: string
          created_at: string
          descricao: string | null
          id: string
          produto_id: string | null
          quantidade: number | null
          valor_total: number | null
          valor_unitario: number | null
        }
        Insert: {
          compra_id: string
          created_at?: string
          descricao?: string | null
          id?: string
          produto_id?: string | null
          quantidade?: number | null
          valor_total?: number | null
          valor_unitario?: number | null
        }
        Update: {
          compra_id?: string
          created_at?: string
          descricao?: string | null
          id?: string
          produto_id?: string | null
          quantidade?: number | null
          valor_total?: number | null
          valor_unitario?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "compras_itens_compra_id_fkey"
            columns: ["compra_id"]
            isOneToOne: false
            referencedRelation: "compras"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compras_itens_compra_id_fkey"
            columns: ["compra_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_compras"
            referencedColumns: ["compra_id"]
          },
          {
            foreignKeyName: "compras_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "produtos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compras_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_estoque_posicao"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "compras_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "compras_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque_critico"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "compras_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque_giro"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "compras_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque_posicao"
            referencedColumns: ["produto_id"]
          },
        ]
      }
      conciliacao_bancaria: {
        Row: {
          conta_bancaria_id: string
          created_at: string
          data_conciliacao: string
          empresa_id: string
          id: string
          observacoes: string | null
          total_pares: number
          usuario_id: string | null
        }
        Insert: {
          conta_bancaria_id: string
          created_at?: string
          data_conciliacao?: string
          empresa_id?: string
          id?: string
          observacoes?: string | null
          total_pares?: number
          usuario_id?: string | null
        }
        Update: {
          conta_bancaria_id?: string
          created_at?: string
          data_conciliacao?: string
          empresa_id?: string
          id?: string
          observacoes?: string | null
          total_pares?: number
          usuario_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "conciliacao_bancaria_conta_bancaria_id_fkey"
            columns: ["conta_bancaria_id"]
            isOneToOne: false
            referencedRelation: "contas_bancarias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conciliacao_bancaria_conta_bancaria_id_fkey"
            columns: ["conta_bancaria_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_bancos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conciliacao_bancaria_conta_bancaria_id_fkey"
            columns: ["conta_bancaria_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_bancos_saldo"
            referencedColumns: ["id"]
          },
        ]
      }
      conciliacao_extrato_linhas: {
        Row: {
          conta_bancaria_id: string
          contraparte_documento: string | null
          contraparte_nome: string | null
          created_at: string
          data_movimento: string
          descricao: string
          documento: string | null
          empresa_id: string
          extrato_id: string
          fitid: string | null
          hash_linha: string
          id: string
          metadados: Json
          saldo_apos: number | null
          status: string
          tipo_movimento: string
          updated_at: string
          valor: number
        }
        Insert: {
          conta_bancaria_id: string
          contraparte_documento?: string | null
          contraparte_nome?: string | null
          created_at?: string
          data_movimento: string
          descricao: string
          documento?: string | null
          empresa_id: string
          extrato_id: string
          fitid?: string | null
          hash_linha: string
          id?: string
          metadados?: Json
          saldo_apos?: number | null
          status?: string
          tipo_movimento: string
          updated_at?: string
          valor: number
        }
        Update: {
          conta_bancaria_id?: string
          contraparte_documento?: string | null
          contraparte_nome?: string | null
          created_at?: string
          data_movimento?: string
          descricao?: string
          documento?: string | null
          empresa_id?: string
          extrato_id?: string
          fitid?: string | null
          hash_linha?: string
          id?: string
          metadados?: Json
          saldo_apos?: number | null
          status?: string
          tipo_movimento?: string
          updated_at?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "conciliacao_extrato_linhas_conta_bancaria_id_fkey"
            columns: ["conta_bancaria_id"]
            isOneToOne: false
            referencedRelation: "contas_bancarias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conciliacao_extrato_linhas_conta_bancaria_id_fkey"
            columns: ["conta_bancaria_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_bancos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conciliacao_extrato_linhas_conta_bancaria_id_fkey"
            columns: ["conta_bancaria_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_bancos_saldo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conciliacao_extrato_linhas_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conciliacao_extrato_linhas_extrato_id_fkey"
            columns: ["extrato_id"]
            isOneToOne: false
            referencedRelation: "conciliacao_extratos"
            referencedColumns: ["id"]
          },
        ]
      }
      conciliacao_extratos: {
        Row: {
          arquivo_hash: string
          arquivo_nome: string | null
          conta_bancaria_id: string
          created_at: string
          empresa_id: string
          formato: string
          id: string
          importado_por: string | null
          metadados: Json
          origem: string
          periodo_fim: string | null
          periodo_inicio: string | null
          status: string
          total_creditos: number
          total_debitos: number
          total_linhas: number
          updated_at: string
        }
        Insert: {
          arquivo_hash: string
          arquivo_nome?: string | null
          conta_bancaria_id: string
          created_at?: string
          empresa_id: string
          formato?: string
          id?: string
          importado_por?: string | null
          metadados?: Json
          origem?: string
          periodo_fim?: string | null
          periodo_inicio?: string | null
          status?: string
          total_creditos?: number
          total_debitos?: number
          total_linhas?: number
          updated_at?: string
        }
        Update: {
          arquivo_hash?: string
          arquivo_nome?: string | null
          conta_bancaria_id?: string
          created_at?: string
          empresa_id?: string
          formato?: string
          id?: string
          importado_por?: string | null
          metadados?: Json
          origem?: string
          periodo_fim?: string | null
          periodo_inicio?: string | null
          status?: string
          total_creditos?: number
          total_debitos?: number
          total_linhas?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "conciliacao_extratos_conta_bancaria_id_fkey"
            columns: ["conta_bancaria_id"]
            isOneToOne: false
            referencedRelation: "contas_bancarias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conciliacao_extratos_conta_bancaria_id_fkey"
            columns: ["conta_bancaria_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_bancos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conciliacao_extratos_conta_bancaria_id_fkey"
            columns: ["conta_bancaria_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_bancos_saldo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conciliacao_extratos_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
      conciliacao_matches: {
        Row: {
          aprovado_em: string | null
          aprovado_por: string | null
          baixa_id: string | null
          created_at: string
          empresa_id: string
          extrato_linha_id: string
          id: string
          lancamento_id: string
          match_tipo: string
          motivos: Json
          observacao: string | null
          operation_id: string
          regra_id: string | null
          rejeitado_em: string | null
          rejeitado_por: string | null
          score: number
          status: string
          sugerido_por: string | null
          updated_at: string
        }
        Insert: {
          aprovado_em?: string | null
          aprovado_por?: string | null
          baixa_id?: string | null
          created_at?: string
          empresa_id: string
          extrato_linha_id: string
          id?: string
          lancamento_id: string
          match_tipo?: string
          motivos?: Json
          observacao?: string | null
          operation_id?: string
          regra_id?: string | null
          rejeitado_em?: string | null
          rejeitado_por?: string | null
          score?: number
          status?: string
          sugerido_por?: string | null
          updated_at?: string
        }
        Update: {
          aprovado_em?: string | null
          aprovado_por?: string | null
          baixa_id?: string | null
          created_at?: string
          empresa_id?: string
          extrato_linha_id?: string
          id?: string
          lancamento_id?: string
          match_tipo?: string
          motivos?: Json
          observacao?: string | null
          operation_id?: string
          regra_id?: string | null
          rejeitado_em?: string | null
          rejeitado_por?: string | null
          score?: number
          status?: string
          sugerido_por?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "conciliacao_matches_baixa_id_fkey"
            columns: ["baixa_id"]
            isOneToOne: false
            referencedRelation: "financeiro_baixas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conciliacao_matches_baixa_id_fkey"
            columns: ["baixa_id"]
            isOneToOne: false
            referencedRelation: "vw_conciliacao_eventos_financeiros"
            referencedColumns: ["baixa_id"]
          },
          {
            foreignKeyName: "conciliacao_matches_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conciliacao_matches_extrato_linha_id_fkey"
            columns: ["extrato_linha_id"]
            isOneToOne: false
            referencedRelation: "conciliacao_extrato_linhas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conciliacao_matches_lancamento_id_fkey"
            columns: ["lancamento_id"]
            isOneToOne: false
            referencedRelation: "financeiro_lancamentos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conciliacao_matches_lancamento_id_fkey"
            columns: ["lancamento_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_aging_cp"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conciliacao_matches_lancamento_id_fkey"
            columns: ["lancamento_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_aging_cr"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conciliacao_matches_regra_id_fkey"
            columns: ["regra_id"]
            isOneToOne: false
            referencedRelation: "conciliacao_regras"
            referencedColumns: ["id"]
          },
        ]
      }
      conciliacao_pares: {
        Row: {
          conciliacao_id: string
          criado_em: string
          empresa_id: string | null
          extrato_id: string
          id: string
          lancamento_id: string | null
          valor_extrato: number | null
          valor_lancamento: number | null
        }
        Insert: {
          conciliacao_id: string
          criado_em?: string
          empresa_id?: string | null
          extrato_id: string
          id?: string
          lancamento_id?: string | null
          valor_extrato?: number | null
          valor_lancamento?: number | null
        }
        Update: {
          conciliacao_id?: string
          criado_em?: string
          empresa_id?: string | null
          extrato_id?: string
          id?: string
          lancamento_id?: string | null
          valor_extrato?: number | null
          valor_lancamento?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "conciliacao_pares_conciliacao_id_fkey"
            columns: ["conciliacao_id"]
            isOneToOne: false
            referencedRelation: "conciliacao_bancaria"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conciliacao_pares_lancamento_id_fkey"
            columns: ["lancamento_id"]
            isOneToOne: false
            referencedRelation: "financeiro_lancamentos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conciliacao_pares_lancamento_id_fkey"
            columns: ["lancamento_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_aging_cp"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conciliacao_pares_lancamento_id_fkey"
            columns: ["lancamento_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_aging_cr"
            referencedColumns: ["id"]
          },
        ]
      }
      conciliacao_regras: {
        Row: {
          acoes: Json
          ativo: boolean
          condicoes: Json
          created_at: string
          created_by: string | null
          descricao: string | null
          empresa_id: string
          escopo: string
          id: string
          nome: string
          prioridade: number
          published_at: string | null
          status: string
          tipo: string
          updated_at: string
          updated_by: string | null
          versao: number
          vigencia_fim: string | null
          vigencia_inicio: string | null
        }
        Insert: {
          acoes?: Json
          ativo?: boolean
          condicoes?: Json
          created_at?: string
          created_by?: string | null
          descricao?: string | null
          empresa_id: string
          escopo?: string
          id?: string
          nome: string
          prioridade?: number
          published_at?: string | null
          status?: string
          tipo: string
          updated_at?: string
          updated_by?: string | null
          versao?: number
          vigencia_fim?: string | null
          vigencia_inicio?: string | null
        }
        Update: {
          acoes?: Json
          ativo?: boolean
          condicoes?: Json
          created_at?: string
          created_by?: string | null
          descricao?: string | null
          empresa_id?: string
          escopo?: string
          id?: string
          nome?: string
          prioridade?: number
          published_at?: string | null
          status?: string
          tipo?: string
          updated_at?: string
          updated_by?: string | null
          versao?: number
          vigencia_fim?: string | null
          vigencia_inicio?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "conciliacao_regras_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
      conciliacao_regras_auto: {
        Row: {
          ativo: boolean
          created_at: string
          created_by: string | null
          empresa_id: string
          id: string
          nome: string
          score_minimo: number
          tolerancia_dias: number
          tolerancia_valor: number
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          ativo?: boolean
          created_at?: string
          created_by?: string | null
          empresa_id: string
          id?: string
          nome?: string
          score_minimo?: number
          tolerancia_dias?: number
          tolerancia_valor?: number
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          ativo?: boolean
          created_at?: string
          created_by?: string | null
          empresa_id?: string
          id?: string
          nome?: string
          score_minimo?: number
          tolerancia_dias?: number
          tolerancia_valor?: number
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "conciliacao_regras_auto_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
      contas_bancarias: {
        Row: {
          agencia: string | null
          ativo: boolean
          banco_id: string
          conta: string | null
          created_at: string
          descricao: string
          empresa_id: string
          fornecedor_id: string | null
          id: string
          saldo_atual: number | null
          titular: string | null
          updated_at: string
        }
        Insert: {
          agencia?: string | null
          ativo?: boolean
          banco_id: string
          conta?: string | null
          created_at?: string
          descricao: string
          empresa_id?: string
          fornecedor_id?: string | null
          id?: string
          saldo_atual?: number | null
          titular?: string | null
          updated_at?: string
        }
        Update: {
          agencia?: string | null
          ativo?: boolean
          banco_id?: string
          conta?: string | null
          created_at?: string
          descricao?: string
          empresa_id?: string
          fornecedor_id?: string | null
          id?: string
          saldo_atual?: number | null
          titular?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "contas_bancarias_banco_id_fkey"
            columns: ["banco_id"]
            isOneToOne: false
            referencedRelation: "bancos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contas_bancarias_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contas_bancarias_fornecedor_id_fkey"
            columns: ["fornecedor_id"]
            isOneToOne: false
            referencedRelation: "fornecedores"
            referencedColumns: ["id"]
          },
        ]
      }
      contas_contabeis: {
        Row: {
          aceita_lancamento: boolean | null
          ativo: boolean
          codigo: string
          conta_pai_id: string | null
          conta_sintetica_codigo: string | null
          created_at: string
          descricao: string
          i_level: string | null
          id: string
          natureza: string | null
        }
        Insert: {
          aceita_lancamento?: boolean | null
          ativo?: boolean
          codigo: string
          conta_pai_id?: string | null
          conta_sintetica_codigo?: string | null
          created_at?: string
          descricao: string
          i_level?: string | null
          id?: string
          natureza?: string | null
        }
        Update: {
          aceita_lancamento?: boolean | null
          ativo?: boolean
          codigo?: string
          conta_pai_id?: string | null
          conta_sintetica_codigo?: string | null
          created_at?: string
          descricao?: string
          i_level?: string | null
          id?: string
          natureza?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "contas_contabeis_conta_pai_id_fkey"
            columns: ["conta_pai_id"]
            isOneToOne: false
            referencedRelation: "contas_contabeis"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contas_contabeis_conta_sintetica_codigo_fkey"
            columns: ["conta_sintetica_codigo"]
            isOneToOne: false
            referencedRelation: "contas_contabeis_sinteticas"
            referencedColumns: ["codigo"]
          },
        ]
      }
      contas_contabeis_sinteticas: {
        Row: {
          ativo: boolean
          codigo: string
          conta_pai_codigo: string | null
          created_at: string
          descricao: string
          id: string
          nivel: number | null
        }
        Insert: {
          ativo?: boolean
          codigo: string
          conta_pai_codigo?: string | null
          created_at?: string
          descricao: string
          id?: string
          nivel?: number | null
        }
        Update: {
          ativo?: boolean
          codigo?: string
          conta_pai_codigo?: string | null
          created_at?: string
          descricao?: string
          id?: string
          nivel?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "contas_contabeis_sinteticas_conta_pai_codigo_fkey"
            columns: ["conta_pai_codigo"]
            isOneToOne: false
            referencedRelation: "contas_contabeis_sinteticas"
            referencedColumns: ["codigo"]
          },
        ]
      }
      cotacoes_compra: {
        Row: {
          ativo: boolean
          created_at: string
          data_cotacao: string | null
          data_validade: string | null
          id: string
          numero: string
          observacoes: string | null
          status: string | null
          updated_at: string
        }
        Insert: {
          ativo?: boolean
          created_at?: string
          data_cotacao?: string | null
          data_validade?: string | null
          id?: string
          numero: string
          observacoes?: string | null
          status?: string | null
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          data_cotacao?: string | null
          data_validade?: string | null
          id?: string
          numero?: string
          observacoes?: string | null
          status?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      cotacoes_compra_itens: {
        Row: {
          cotacao_compra_id: string
          created_at: string
          id: string
          produto_id: string | null
          quantidade: number | null
          unidade: string | null
        }
        Insert: {
          cotacao_compra_id: string
          created_at?: string
          id?: string
          produto_id?: string | null
          quantidade?: number | null
          unidade?: string | null
        }
        Update: {
          cotacao_compra_id?: string
          created_at?: string
          id?: string
          produto_id?: string | null
          quantidade?: number | null
          unidade?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "cotacoes_compra_itens_cotacao_compra_id_fkey"
            columns: ["cotacao_compra_id"]
            isOneToOne: false
            referencedRelation: "cotacoes_compra"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cotacoes_compra_itens_cotacao_compra_id_fkey"
            columns: ["cotacao_compra_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_compras"
            referencedColumns: ["cotacao_id"]
          },
          {
            foreignKeyName: "cotacoes_compra_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "produtos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cotacoes_compra_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_estoque_posicao"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "cotacoes_compra_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "cotacoes_compra_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque_critico"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "cotacoes_compra_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque_giro"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "cotacoes_compra_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque_posicao"
            referencedColumns: ["produto_id"]
          },
        ]
      }
      cotacoes_compra_propostas: {
        Row: {
          cotacao_compra_id: string
          created_at: string
          fornecedor_id: string
          id: string
          item_id: string | null
          observacoes: string | null
          prazo_entrega_dias: number | null
          preco_unitario: number | null
          selecionado: boolean | null
        }
        Insert: {
          cotacao_compra_id: string
          created_at?: string
          fornecedor_id: string
          id?: string
          item_id?: string | null
          observacoes?: string | null
          prazo_entrega_dias?: number | null
          preco_unitario?: number | null
          selecionado?: boolean | null
        }
        Update: {
          cotacao_compra_id?: string
          created_at?: string
          fornecedor_id?: string
          id?: string
          item_id?: string | null
          observacoes?: string | null
          prazo_entrega_dias?: number | null
          preco_unitario?: number | null
          selecionado?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "cotacoes_compra_propostas_cotacao_compra_id_fkey"
            columns: ["cotacao_compra_id"]
            isOneToOne: false
            referencedRelation: "cotacoes_compra"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cotacoes_compra_propostas_cotacao_compra_id_fkey"
            columns: ["cotacao_compra_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_compras"
            referencedColumns: ["cotacao_id"]
          },
          {
            foreignKeyName: "cotacoes_compra_propostas_fornecedor_id_fkey"
            columns: ["fornecedor_id"]
            isOneToOne: false
            referencedRelation: "fornecedores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cotacoes_compra_propostas_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "cotacoes_compra_itens"
            referencedColumns: ["id"]
          },
        ]
      }
      cron_health: {
        Row: {
          job_name: string
          last_error: string | null
          last_run_at: string
          last_status: string
          runs_count: number
        }
        Insert: {
          job_name: string
          last_error?: string | null
          last_run_at?: string
          last_status?: string
          runs_count?: number
        }
        Update: {
          job_name?: string
          last_error?: string | null
          last_run_at?: string
          last_status?: string
          runs_count?: number
        }
        Relationships: []
      }
      cte_distdfe_sync: {
        Row: {
          ambiente: string
          bloqueado_ate: string | null
          empresa_id: string
          id: string
          max_nsu: string
          ultima_sincronizacao: string | null
          ultimo_cstat: string | null
          ultimo_motivo: string | null
          ultimo_nsu: string
          updated_at: string
        }
        Insert: {
          ambiente?: string
          bloqueado_ate?: string | null
          empresa_id?: string
          id?: string
          max_nsu?: string
          ultima_sincronizacao?: string | null
          ultimo_cstat?: string | null
          ultimo_motivo?: string | null
          ultimo_nsu?: string
          updated_at?: string
        }
        Update: {
          ambiente?: string
          bloqueado_ate?: string | null
          empresa_id?: string
          id?: string
          max_nsu?: string
          ultima_sincronizacao?: string | null
          ultimo_cstat?: string | null
          ultimo_motivo?: string | null
          ultimo_nsu?: string
          updated_at?: string
        }
        Relationships: []
      }
      cte_distribuicao: {
        Row: {
          ambiente: string
          chave_acesso: string
          empresa_id: string
          erro: string | null
          id: string
          nota_fiscal_id: string | null
          nsu: string | null
          recebido_em: string
          resumo: Json
          schema_documento: string | null
          status_processamento: string
          updated_at: string
          xml_path: string | null
        }
        Insert: {
          ambiente?: string
          chave_acesso: string
          empresa_id?: string
          erro?: string | null
          id?: string
          nota_fiscal_id?: string | null
          nsu?: string | null
          recebido_em?: string
          resumo?: Json
          schema_documento?: string | null
          status_processamento?: string
          updated_at?: string
          xml_path?: string | null
        }
        Update: {
          ambiente?: string
          chave_acesso?: string
          empresa_id?: string
          erro?: string | null
          id?: string
          nota_fiscal_id?: string | null
          nsu?: string | null
          recebido_em?: string
          resumo?: Json
          schema_documento?: string | null
          status_processamento?: string
          updated_at?: string
          xml_path?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "cte_distribuicao_nota_fiscal_id_fkey"
            columns: ["nota_fiscal_id"]
            isOneToOne: false
            referencedRelation: "notas_fiscais"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cte_distribuicao_nota_fiscal_id_fkey"
            columns: ["nota_fiscal_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_comercial"
            referencedColumns: ["nf_id"]
          },
          {
            foreignKeyName: "cte_distribuicao_nota_fiscal_id_fkey"
            columns: ["nota_fiscal_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_fiscal"
            referencedColumns: ["nf_id"]
          },
        ]
      }
      cte_nfe_referencias: {
        Row: {
          created_at: string
          cte_id: string
          empresa_id: string
          id: string
          nfe_chave: string
          nfe_id: string | null
          origem: string
          status_vinculo: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          cte_id: string
          empresa_id?: string
          id?: string
          nfe_chave: string
          nfe_id?: string | null
          origem?: string
          status_vinculo?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          cte_id?: string
          empresa_id?: string
          id?: string
          nfe_chave?: string
          nfe_id?: string | null
          origem?: string
          status_vinculo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "cte_nfe_referencias_cte_id_fkey"
            columns: ["cte_id"]
            isOneToOne: false
            referencedRelation: "notas_fiscais"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cte_nfe_referencias_cte_id_fkey"
            columns: ["cte_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_comercial"
            referencedColumns: ["nf_id"]
          },
          {
            foreignKeyName: "cte_nfe_referencias_cte_id_fkey"
            columns: ["cte_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_fiscal"
            referencedColumns: ["nf_id"]
          },
          {
            foreignKeyName: "cte_nfe_referencias_nfe_id_fkey"
            columns: ["nfe_id"]
            isOneToOne: false
            referencedRelation: "notas_fiscais"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cte_nfe_referencias_nfe_id_fkey"
            columns: ["nfe_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_comercial"
            referencedColumns: ["nf_id"]
          },
          {
            foreignKeyName: "cte_nfe_referencias_nfe_id_fkey"
            columns: ["nfe_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_fiscal"
            referencedColumns: ["nf_id"]
          },
        ]
      }
      cte_rateios: {
        Row: {
          confirmado_em: string
          created_at: string
          criterio: string
          cte_id: string
          empresa_id: string
          estornado_em: string | null
          id: string
          nfe_id: string
          percentual_rateio: number
          referencia_id: string | null
          status: string
          updated_at: string
          valor_base_nfe: number
          valor_rateado: number
          valor_total_rateio: number
        }
        Insert: {
          confirmado_em?: string
          created_at?: string
          criterio?: string
          cte_id: string
          empresa_id?: string
          estornado_em?: string | null
          id?: string
          nfe_id: string
          percentual_rateio?: number
          referencia_id?: string | null
          status?: string
          updated_at?: string
          valor_base_nfe?: number
          valor_rateado?: number
          valor_total_rateio?: number
        }
        Update: {
          confirmado_em?: string
          created_at?: string
          criterio?: string
          cte_id?: string
          empresa_id?: string
          estornado_em?: string | null
          id?: string
          nfe_id?: string
          percentual_rateio?: number
          referencia_id?: string | null
          status?: string
          updated_at?: string
          valor_base_nfe?: number
          valor_rateado?: number
          valor_total_rateio?: number
        }
        Relationships: [
          {
            foreignKeyName: "cte_rateios_cte_id_fkey"
            columns: ["cte_id"]
            isOneToOne: false
            referencedRelation: "notas_fiscais"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cte_rateios_cte_id_fkey"
            columns: ["cte_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_comercial"
            referencedColumns: ["nf_id"]
          },
          {
            foreignKeyName: "cte_rateios_cte_id_fkey"
            columns: ["cte_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_fiscal"
            referencedColumns: ["nf_id"]
          },
          {
            foreignKeyName: "cte_rateios_nfe_id_fkey"
            columns: ["nfe_id"]
            isOneToOne: false
            referencedRelation: "notas_fiscais"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cte_rateios_nfe_id_fkey"
            columns: ["nfe_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_comercial"
            referencedColumns: ["nf_id"]
          },
          {
            foreignKeyName: "cte_rateios_nfe_id_fkey"
            columns: ["nfe_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_fiscal"
            referencedColumns: ["nf_id"]
          },
          {
            foreignKeyName: "cte_rateios_referencia_id_fkey"
            columns: ["referencia_id"]
            isOneToOne: false
            referencedRelation: "cte_nfe_referencias"
            referencedColumns: ["id"]
          },
        ]
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      empresa_config: {
        Row: {
          ambiente_padrao: string | null
          ambiente_sefaz: string | null
          bairro: string | null
          cep: string | null
          cidade: string | null
          cnae: string | null
          cnpj: string | null
          codigo_ibge_municipio: string | null
          complemento: string | null
          conciliacao_tolerancias: Json
          contingencia_inicio: string | null
          contingencia_motivo: string | null
          cor_primaria: string | null
          cor_secundaria: string | null
          created_at: string
          crt: string | null
          email: string | null
          email_fiscal: string | null
          geral_legacy: Json | null
          id: string
          inscricao_estadual: string | null
          inscricao_municipal: string | null
          logo_url: string | null
          logradouro: string | null
          marca_subtitulo: string | null
          marca_texto: string | null
          modo_emissao_nfe: string
          nome_fantasia: string | null
          numero: string | null
          proximo_numero_nfe: number | null
          razao_social: string | null
          regime_tributario: string | null
          responsavel: string | null
          serie_padrao_nfe: string | null
          simbolo_url: string | null
          site: string | null
          telefone: string | null
          uf: string | null
          updated_at: string
          updated_by: string | null
          whatsapp: string | null
        }
        Insert: {
          ambiente_padrao?: string | null
          ambiente_sefaz?: string | null
          bairro?: string | null
          cep?: string | null
          cidade?: string | null
          cnae?: string | null
          cnpj?: string | null
          codigo_ibge_municipio?: string | null
          complemento?: string | null
          conciliacao_tolerancias?: Json
          contingencia_inicio?: string | null
          contingencia_motivo?: string | null
          cor_primaria?: string | null
          cor_secundaria?: string | null
          created_at?: string
          crt?: string | null
          email?: string | null
          email_fiscal?: string | null
          geral_legacy?: Json | null
          id?: string
          inscricao_estadual?: string | null
          inscricao_municipal?: string | null
          logo_url?: string | null
          logradouro?: string | null
          marca_subtitulo?: string | null
          marca_texto?: string | null
          modo_emissao_nfe?: string
          nome_fantasia?: string | null
          numero?: string | null
          proximo_numero_nfe?: number | null
          razao_social?: string | null
          regime_tributario?: string | null
          responsavel?: string | null
          serie_padrao_nfe?: string | null
          simbolo_url?: string | null
          site?: string | null
          telefone?: string | null
          uf?: string | null
          updated_at?: string
          updated_by?: string | null
          whatsapp?: string | null
        }
        Update: {
          ambiente_padrao?: string | null
          ambiente_sefaz?: string | null
          bairro?: string | null
          cep?: string | null
          cidade?: string | null
          cnae?: string | null
          cnpj?: string | null
          codigo_ibge_municipio?: string | null
          complemento?: string | null
          conciliacao_tolerancias?: Json
          contingencia_inicio?: string | null
          contingencia_motivo?: string | null
          cor_primaria?: string | null
          cor_secundaria?: string | null
          created_at?: string
          crt?: string | null
          email?: string | null
          email_fiscal?: string | null
          geral_legacy?: Json | null
          id?: string
          inscricao_estadual?: string | null
          inscricao_municipal?: string | null
          logo_url?: string | null
          logradouro?: string | null
          marca_subtitulo?: string | null
          marca_texto?: string | null
          modo_emissao_nfe?: string
          nome_fantasia?: string | null
          numero?: string | null
          proximo_numero_nfe?: number | null
          razao_social?: string | null
          regime_tributario?: string | null
          responsavel?: string | null
          serie_padrao_nfe?: string | null
          simbolo_url?: string | null
          site?: string | null
          telefone?: string | null
          uf?: string | null
          updated_at?: string
          updated_by?: string | null
          whatsapp?: string | null
        }
        Relationships: []
      }
      empresas: {
        Row: {
          ativo: boolean
          cnpj: string | null
          created_at: string
          id: string
          nome: string
          updated_at: string
        }
        Insert: {
          ativo?: boolean
          cnpj?: string | null
          created_at?: string
          id?: string
          nome: string
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          cnpj?: string | null
          created_at?: string
          id?: string
          nome?: string
          updated_at?: string
        }
        Relationships: []
      }
      estoque_movimentos: {
        Row: {
          aprovado_em: string | null
          aprovado_por: string | null
          categoria_ajuste: string | null
          created_at: string
          documento_id: string | null
          documento_tipo: string | null
          empresa_id: string
          id: string
          motivo: string | null
          motivo_estruturado: string | null
          produto_id: string
          quantidade: number
          requer_aprovacao: boolean
          saldo_anterior: number | null
          saldo_atual: number | null
          tipo: string
          usuario_id: string | null
        }
        Insert: {
          aprovado_em?: string | null
          aprovado_por?: string | null
          categoria_ajuste?: string | null
          created_at?: string
          documento_id?: string | null
          documento_tipo?: string | null
          empresa_id?: string
          id?: string
          motivo?: string | null
          motivo_estruturado?: string | null
          produto_id: string
          quantidade: number
          requer_aprovacao?: boolean
          saldo_anterior?: number | null
          saldo_atual?: number | null
          tipo: string
          usuario_id?: string | null
        }
        Update: {
          aprovado_em?: string | null
          aprovado_por?: string | null
          categoria_ajuste?: string | null
          created_at?: string
          documento_id?: string | null
          documento_tipo?: string | null
          empresa_id?: string
          id?: string
          motivo?: string | null
          motivo_estruturado?: string | null
          produto_id?: string
          quantidade?: number
          requer_aprovacao?: boolean
          saldo_anterior?: number | null
          saldo_atual?: number | null
          tipo?: string
          usuario_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "estoque_movimentos_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "produtos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "estoque_movimentos_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_estoque_posicao"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "estoque_movimentos_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "estoque_movimentos_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque_critico"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "estoque_movimentos_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque_giro"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "estoque_movimentos_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque_posicao"
            referencedColumns: ["produto_id"]
          },
        ]
      }
      eventos_fiscais: {
        Row: {
          codigo_evento: string | null
          correcao: string | null
          created_at: string
          data_evento: string | null
          id: string
          justificativa: string | null
          motivo_retorno: string | null
          nfe_distribuicao_id: string | null
          nota_fiscal_id: string | null
          protocolo: string | null
          sequencia: number
          status_sefaz: string
          tipo_evento: string
          updated_at: string
          usuario_id: string | null
          xml_envio: string | null
          xml_retorno: string | null
        }
        Insert: {
          codigo_evento?: string | null
          correcao?: string | null
          created_at?: string
          data_evento?: string | null
          id?: string
          justificativa?: string | null
          motivo_retorno?: string | null
          nfe_distribuicao_id?: string | null
          nota_fiscal_id?: string | null
          protocolo?: string | null
          sequencia?: number
          status_sefaz?: string
          tipo_evento: string
          updated_at?: string
          usuario_id?: string | null
          xml_envio?: string | null
          xml_retorno?: string | null
        }
        Update: {
          codigo_evento?: string | null
          correcao?: string | null
          created_at?: string
          data_evento?: string | null
          id?: string
          justificativa?: string | null
          motivo_retorno?: string | null
          nfe_distribuicao_id?: string | null
          nota_fiscal_id?: string | null
          protocolo?: string | null
          sequencia?: number
          status_sefaz?: string
          tipo_evento?: string
          updated_at?: string
          usuario_id?: string | null
          xml_envio?: string | null
          xml_retorno?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "eventos_fiscais_nfe_distribuicao_id_fkey"
            columns: ["nfe_distribuicao_id"]
            isOneToOne: false
            referencedRelation: "nfe_distribuicao"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "eventos_fiscais_nfe_distribuicao_id_fkey"
            columns: ["nfe_distribuicao_id"]
            isOneToOne: false
            referencedRelation: "v_nfe_portal"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "eventos_fiscais_nota_fiscal_id_fkey"
            columns: ["nota_fiscal_id"]
            isOneToOne: false
            referencedRelation: "notas_fiscais"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "eventos_fiscais_nota_fiscal_id_fkey"
            columns: ["nota_fiscal_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_comercial"
            referencedColumns: ["nf_id"]
          },
          {
            foreignKeyName: "eventos_fiscais_nota_fiscal_id_fkey"
            columns: ["nota_fiscal_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_fiscal"
            referencedColumns: ["nf_id"]
          },
        ]
      }
      fechamento_caixa_saldos: {
        Row: {
          conta_bancaria_id: string | null
          created_at: string | null
          fechamento_id: string
          id: string
          saldo_final: number
          total_entradas: number
          total_saidas: number
        }
        Insert: {
          conta_bancaria_id?: string | null
          created_at?: string | null
          fechamento_id: string
          id?: string
          saldo_final?: number
          total_entradas?: number
          total_saidas?: number
        }
        Update: {
          conta_bancaria_id?: string | null
          created_at?: string | null
          fechamento_id?: string
          id?: string
          saldo_final?: number
          total_entradas?: number
          total_saidas?: number
        }
        Relationships: [
          {
            foreignKeyName: "fechamento_caixa_saldos_fechamento_id_fkey"
            columns: ["fechamento_id"]
            isOneToOne: false
            referencedRelation: "fechamentos_mensais"
            referencedColumns: ["id"]
          },
        ]
      }
      fechamento_estoque_saldos: {
        Row: {
          created_at: string | null
          custo_unitario: number
          fechamento_id: string
          grupo_id: string | null
          id: string
          produto_id: string
          quantidade: number
          valor_total: number
        }
        Insert: {
          created_at?: string | null
          custo_unitario?: number
          fechamento_id: string
          grupo_id?: string | null
          id?: string
          produto_id: string
          quantidade?: number
          valor_total?: number
        }
        Update: {
          created_at?: string | null
          custo_unitario?: number
          fechamento_id?: string
          grupo_id?: string | null
          id?: string
          produto_id?: string
          quantidade?: number
          valor_total?: number
        }
        Relationships: [
          {
            foreignKeyName: "fechamento_estoque_saldos_fechamento_id_fkey"
            columns: ["fechamento_id"]
            isOneToOne: false
            referencedRelation: "fechamentos_mensais"
            referencedColumns: ["id"]
          },
        ]
      }
      fechamento_financeiro_saldos: {
        Row: {
          conta_bancaria_id: string | null
          conta_contabil_id: string | null
          created_at: string | null
          data_vencimento: string | null
          faixa_aging: string | null
          fechamento_id: string
          id: string
          parceiro_id: string | null
          parceiro_tipo: string | null
          saldo_aberto: number
          status: string | null
          tipo: string
          valor_original: number
          valor_pago: number
        }
        Insert: {
          conta_bancaria_id?: string | null
          conta_contabil_id?: string | null
          created_at?: string | null
          data_vencimento?: string | null
          faixa_aging?: string | null
          fechamento_id: string
          id?: string
          parceiro_id?: string | null
          parceiro_tipo?: string | null
          saldo_aberto?: number
          status?: string | null
          tipo: string
          valor_original?: number
          valor_pago?: number
        }
        Update: {
          conta_bancaria_id?: string | null
          conta_contabil_id?: string | null
          created_at?: string | null
          data_vencimento?: string | null
          faixa_aging?: string | null
          fechamento_id?: string
          id?: string
          parceiro_id?: string | null
          parceiro_tipo?: string | null
          saldo_aberto?: number
          status?: string | null
          tipo?: string
          valor_original?: number
          valor_pago?: number
        }
        Relationships: [
          {
            foreignKeyName: "fechamento_financeiro_saldos_fechamento_id_fkey"
            columns: ["fechamento_id"]
            isOneToOne: false
            referencedRelation: "fechamentos_mensais"
            referencedColumns: ["id"]
          },
        ]
      }
      fechamento_fopag_resumo: {
        Row: {
          competencia: string
          created_at: string | null
          descontos: number
          fechamento_id: string
          funcionario_id: string | null
          id: string
          proventos: number
          salario_base: number
          valor_liquido: number
        }
        Insert: {
          competencia: string
          created_at?: string | null
          descontos?: number
          fechamento_id: string
          funcionario_id?: string | null
          id?: string
          proventos?: number
          salario_base?: number
          valor_liquido?: number
        }
        Update: {
          competencia?: string
          created_at?: string | null
          descontos?: number
          fechamento_id?: string
          funcionario_id?: string | null
          id?: string
          proventos?: number
          salario_base?: number
          valor_liquido?: number
        }
        Relationships: [
          {
            foreignKeyName: "fechamento_fopag_resumo_fechamento_id_fkey"
            columns: ["fechamento_id"]
            isOneToOne: false
            referencedRelation: "fechamentos_mensais"
            referencedColumns: ["id"]
          },
        ]
      }
      fechamentos_mensais: {
        Row: {
          competencia: string
          created_at: string | null
          empresa_id: string | null
          fechado_em: string | null
          fechado_por: string | null
          id: string
          observacoes: string | null
          status: string | null
          updated_at: string | null
        }
        Insert: {
          competencia: string
          created_at?: string | null
          empresa_id?: string | null
          fechado_em?: string | null
          fechado_por?: string | null
          id?: string
          observacoes?: string | null
          status?: string | null
          updated_at?: string | null
        }
        Update: {
          competencia?: string
          created_at?: string | null
          empresa_id?: string | null
          fechado_em?: string | null
          fechado_por?: string | null
          id?: string
          observacoes?: string | null
          status?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      financeiro_aliases: {
        Row: {
          centro_custo_id: string | null
          cliente_id: string | null
          conta_contabil_id: string | null
          created_at: string
          criado_por: string | null
          descricao_normalizada: string
          empresa_id: string
          fornecedor_id: string | null
          hits: number
          id: string
          ultima_confirmacao_em: string
          updated_at: string
        }
        Insert: {
          centro_custo_id?: string | null
          cliente_id?: string | null
          conta_contabil_id?: string | null
          created_at?: string
          criado_por?: string | null
          descricao_normalizada: string
          empresa_id?: string
          fornecedor_id?: string | null
          hits?: number
          id?: string
          ultima_confirmacao_em?: string
          updated_at?: string
        }
        Update: {
          centro_custo_id?: string | null
          cliente_id?: string | null
          conta_contabil_id?: string | null
          created_at?: string
          criado_por?: string | null
          descricao_normalizada?: string
          empresa_id?: string
          fornecedor_id?: string | null
          hits?: number
          id?: string
          ultima_confirmacao_em?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "financeiro_aliases_centro_custo_id_fkey"
            columns: ["centro_custo_id"]
            isOneToOne: false
            referencedRelation: "centros_custo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_aliases_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_aliases_conta_contabil_id_fkey"
            columns: ["conta_contabil_id"]
            isOneToOne: false
            referencedRelation: "contas_contabeis"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_aliases_fornecedor_id_fkey"
            columns: ["fornecedor_id"]
            isOneToOne: false
            referencedRelation: "fornecedores"
            referencedColumns: ["id"]
          },
        ]
      }
      financeiro_auditoria: {
        Row: {
          baixa_id: string | null
          created_at: string
          evento: string
          id: string
          lancamento_id: string | null
          payload: Json | null
          usuario_id: string | null
        }
        Insert: {
          baixa_id?: string | null
          created_at?: string
          evento: string
          id?: string
          lancamento_id?: string | null
          payload?: Json | null
          usuario_id?: string | null
        }
        Update: {
          baixa_id?: string | null
          created_at?: string
          evento?: string
          id?: string
          lancamento_id?: string | null
          payload?: Json | null
          usuario_id?: string | null
        }
        Relationships: []
      }
      financeiro_baixa_lotes: {
        Row: {
          cartao_fatura_id: string | null
          conta_bancaria_id: string | null
          created_at: string
          data_pagamento: string
          empresa_id: string
          forma_pagamento: string | null
          id: string
          observacoes: string | null
          tipo: string
          usuario_id: string | null
          valor_total: number
        }
        Insert: {
          cartao_fatura_id?: string | null
          conta_bancaria_id?: string | null
          created_at?: string
          data_pagamento: string
          empresa_id?: string
          forma_pagamento?: string | null
          id?: string
          observacoes?: string | null
          tipo: string
          usuario_id?: string | null
          valor_total?: number
        }
        Update: {
          cartao_fatura_id?: string | null
          conta_bancaria_id?: string | null
          created_at?: string
          data_pagamento?: string
          empresa_id?: string
          forma_pagamento?: string | null
          id?: string
          observacoes?: string | null
          tipo?: string
          usuario_id?: string | null
          valor_total?: number
        }
        Relationships: [
          {
            foreignKeyName: "financeiro_baixa_lotes_cartao_fatura_id_fkey"
            columns: ["cartao_fatura_id"]
            isOneToOne: false
            referencedRelation: "cartao_faturas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_baixa_lotes_conta_bancaria_id_fkey"
            columns: ["conta_bancaria_id"]
            isOneToOne: false
            referencedRelation: "contas_bancarias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_baixa_lotes_conta_bancaria_id_fkey"
            columns: ["conta_bancaria_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_bancos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_baixa_lotes_conta_bancaria_id_fkey"
            columns: ["conta_bancaria_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_bancos_saldo"
            referencedColumns: ["id"]
          },
        ]
      }
      financeiro_baixas: {
        Row: {
          abatimento: number
          conciliacao_data: string | null
          conciliacao_extrato_referencia: string | null
          conciliacao_status: string
          conciliacao_usuario: string | null
          conta_bancaria_id: string | null
          created_at: string
          data_baixa: string
          desconto: number
          empresa_id: string
          estornada_em: string | null
          estornada_por: string | null
          forma_pagamento: string | null
          grupo_baixa_id: string | null
          id: string
          juros: number
          lancamento_id: string
          motivo_estorno: string | null
          multa: number
          observacoes: string | null
          valor_movimento_bancario: number | null
          valor_pago: number
        }
        Insert: {
          abatimento?: number
          conciliacao_data?: string | null
          conciliacao_extrato_referencia?: string | null
          conciliacao_status?: string
          conciliacao_usuario?: string | null
          conta_bancaria_id?: string | null
          created_at?: string
          data_baixa: string
          desconto?: number
          empresa_id?: string
          estornada_em?: string | null
          estornada_por?: string | null
          forma_pagamento?: string | null
          grupo_baixa_id?: string | null
          id?: string
          juros?: number
          lancamento_id: string
          motivo_estorno?: string | null
          multa?: number
          observacoes?: string | null
          valor_movimento_bancario?: number | null
          valor_pago: number
        }
        Update: {
          abatimento?: number
          conciliacao_data?: string | null
          conciliacao_extrato_referencia?: string | null
          conciliacao_status?: string
          conciliacao_usuario?: string | null
          conta_bancaria_id?: string | null
          created_at?: string
          data_baixa?: string
          desconto?: number
          empresa_id?: string
          estornada_em?: string | null
          estornada_por?: string | null
          forma_pagamento?: string | null
          grupo_baixa_id?: string | null
          id?: string
          juros?: number
          lancamento_id?: string
          motivo_estorno?: string | null
          multa?: number
          observacoes?: string | null
          valor_movimento_bancario?: number | null
          valor_pago?: number
        }
        Relationships: [
          {
            foreignKeyName: "financeiro_baixas_conta_bancaria_id_fkey"
            columns: ["conta_bancaria_id"]
            isOneToOne: false
            referencedRelation: "contas_bancarias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_baixas_conta_bancaria_id_fkey"
            columns: ["conta_bancaria_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_bancos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_baixas_conta_bancaria_id_fkey"
            columns: ["conta_bancaria_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_bancos_saldo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_baixas_grupo_baixa_id_fkey"
            columns: ["grupo_baixa_id"]
            isOneToOne: false
            referencedRelation: "financeiro_baixa_lotes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_baixas_lancamento_id_fkey"
            columns: ["lancamento_id"]
            isOneToOne: false
            referencedRelation: "financeiro_lancamentos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_baixas_lancamento_id_fkey"
            columns: ["lancamento_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_aging_cp"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_baixas_lancamento_id_fkey"
            columns: ["lancamento_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_aging_cr"
            referencedColumns: ["id"]
          },
        ]
      }
      financeiro_conciliacao_auditoria: {
        Row: {
          acao: string
          criado_em: string
          empresa_id: string
          entidade: string
          entidade_id: string | null
          id: string
          payload: Json | null
          usuario_id: string | null
        }
        Insert: {
          acao: string
          criado_em?: string
          empresa_id: string
          entidade: string
          entidade_id?: string | null
          id?: string
          payload?: Json | null
          usuario_id?: string | null
        }
        Update: {
          acao?: string
          criado_em?: string
          empresa_id?: string
          entidade?: string
          entidade_id?: string | null
          id?: string
          payload?: Json | null
          usuario_id?: string | null
        }
        Relationships: []
      }
      financeiro_extrato_importacoes: {
        Row: {
          arquivo_hash: string | null
          baixa_id: string | null
          categoria_sugerida: string | null
          conta_bancaria_id: string
          created_at: string
          data: string
          descricao: string | null
          documento: string | null
          documento_importacao_id: string | null
          empresa_id: string
          favorecido: string | null
          favorecido_documento: string | null
          fitid: string
          forma_pagamento: string | null
          id: string
          importado_por: string | null
          is_transferencia_interna: boolean
          lote_id: string | null
          natureza: string | null
          origem: string
          origem_padrao: string | null
          status: string
          sugestao_lancamento_id: string | null
          sugestao_motivos: Json | null
          sugestao_score: number | null
          transferencia_par_id: string | null
          updated_at: string
          valor: number
        }
        Insert: {
          arquivo_hash?: string | null
          baixa_id?: string | null
          categoria_sugerida?: string | null
          conta_bancaria_id: string
          created_at?: string
          data: string
          descricao?: string | null
          documento?: string | null
          documento_importacao_id?: string | null
          empresa_id: string
          favorecido?: string | null
          favorecido_documento?: string | null
          fitid: string
          forma_pagamento?: string | null
          id?: string
          importado_por?: string | null
          is_transferencia_interna?: boolean
          lote_id?: string | null
          natureza?: string | null
          origem?: string
          origem_padrao?: string | null
          status?: string
          sugestao_lancamento_id?: string | null
          sugestao_motivos?: Json | null
          sugestao_score?: number | null
          transferencia_par_id?: string | null
          updated_at?: string
          valor: number
        }
        Update: {
          arquivo_hash?: string | null
          baixa_id?: string | null
          categoria_sugerida?: string | null
          conta_bancaria_id?: string
          created_at?: string
          data?: string
          descricao?: string | null
          documento?: string | null
          documento_importacao_id?: string | null
          empresa_id?: string
          favorecido?: string | null
          favorecido_documento?: string | null
          fitid?: string
          forma_pagamento?: string | null
          id?: string
          importado_por?: string | null
          is_transferencia_interna?: boolean
          lote_id?: string | null
          natureza?: string | null
          origem?: string
          origem_padrao?: string | null
          status?: string
          sugestao_lancamento_id?: string | null
          sugestao_motivos?: Json | null
          sugestao_score?: number | null
          transferencia_par_id?: string | null
          updated_at?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "fin_extrato_documento_importacao_fk"
            columns: ["documento_importacao_id"]
            isOneToOne: false
            referencedRelation: "financeiro_importacoes_docs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_extrato_importacoes_baixa_id_fkey"
            columns: ["baixa_id"]
            isOneToOne: false
            referencedRelation: "financeiro_baixas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_extrato_importacoes_baixa_id_fkey"
            columns: ["baixa_id"]
            isOneToOne: false
            referencedRelation: "vw_conciliacao_eventos_financeiros"
            referencedColumns: ["baixa_id"]
          },
          {
            foreignKeyName: "financeiro_extrato_importacoes_conta_bancaria_id_fkey"
            columns: ["conta_bancaria_id"]
            isOneToOne: false
            referencedRelation: "contas_bancarias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_extrato_importacoes_conta_bancaria_id_fkey"
            columns: ["conta_bancaria_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_bancos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_extrato_importacoes_conta_bancaria_id_fkey"
            columns: ["conta_bancaria_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_bancos_saldo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_extrato_importacoes_lote_id_fkey"
            columns: ["lote_id"]
            isOneToOne: false
            referencedRelation: "financeiro_extrato_lotes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_extrato_importacoes_transferencia_par_id_fkey"
            columns: ["transferencia_par_id"]
            isOneToOne: false
            referencedRelation: "financeiro_extrato_importacoes"
            referencedColumns: ["id"]
          },
        ]
      }
      financeiro_extrato_lotes: {
        Row: {
          arquivo_hash: string | null
          arquivo_nome: string
          conta_bancaria_id: string
          created_at: string
          criado_por: string | null
          empresa_id: string
          id: string
          inseridas: number
          origem: string
          status: string
          total_transacoes: number
          updated_at: string
        }
        Insert: {
          arquivo_hash?: string | null
          arquivo_nome: string
          conta_bancaria_id: string
          created_at?: string
          criado_por?: string | null
          empresa_id: string
          id?: string
          inseridas?: number
          origem?: string
          status?: string
          total_transacoes?: number
          updated_at?: string
        }
        Update: {
          arquivo_hash?: string | null
          arquivo_nome?: string
          conta_bancaria_id?: string
          created_at?: string
          criado_por?: string | null
          empresa_id?: string
          id?: string
          inseridas?: number
          origem?: string
          status?: string
          total_transacoes?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "financeiro_extrato_lotes_conta_bancaria_id_fkey"
            columns: ["conta_bancaria_id"]
            isOneToOne: false
            referencedRelation: "contas_bancarias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_extrato_lotes_conta_bancaria_id_fkey"
            columns: ["conta_bancaria_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_bancos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_extrato_lotes_conta_bancaria_id_fkey"
            columns: ["conta_bancaria_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_bancos_saldo"
            referencedColumns: ["id"]
          },
        ]
      }
      financeiro_importacoes_docs: {
        Row: {
          arquivo_hash: string | null
          arquivo_nome: string
          cartao_id: string | null
          conta_bancaria_id: string | null
          created_at: string
          empresa_id: string
          id: string
          importado_por: string | null
          origem: string
          periodo_fim: string | null
          periodo_inicio: string | null
          raw_texto: string | null
          status: string
          total_transacoes: number
          updated_at: string
        }
        Insert: {
          arquivo_hash?: string | null
          arquivo_nome: string
          cartao_id?: string | null
          conta_bancaria_id?: string | null
          created_at?: string
          empresa_id?: string
          id?: string
          importado_por?: string | null
          origem: string
          periodo_fim?: string | null
          periodo_inicio?: string | null
          raw_texto?: string | null
          status?: string
          total_transacoes?: number
          updated_at?: string
        }
        Update: {
          arquivo_hash?: string | null
          arquivo_nome?: string
          cartao_id?: string | null
          conta_bancaria_id?: string | null
          created_at?: string
          empresa_id?: string
          id?: string
          importado_por?: string | null
          origem?: string
          periodo_fim?: string | null
          periodo_inicio?: string | null
          raw_texto?: string | null
          status?: string
          total_transacoes?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "financeiro_importacoes_docs_cartao_id_fkey"
            columns: ["cartao_id"]
            isOneToOne: false
            referencedRelation: "cartoes_credito"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_importacoes_docs_conta_bancaria_id_fkey"
            columns: ["conta_bancaria_id"]
            isOneToOne: false
            referencedRelation: "contas_bancarias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_importacoes_docs_conta_bancaria_id_fkey"
            columns: ["conta_bancaria_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_bancos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_importacoes_docs_conta_bancaria_id_fkey"
            columns: ["conta_bancaria_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_bancos_saldo"
            referencedColumns: ["id"]
          },
        ]
      }
      financeiro_lancamentos: {
        Row: {
          ativo: boolean
          banco: string | null
          cartao: string | null
          cartao_fatura_id: string | null
          cartao_id: string | null
          centro_custo_id: string | null
          cliente_id: string | null
          codigo_fluxo_origem: string | null
          conta_bancaria_id: string | null
          conta_contabil_id: string | null
          created_at: string
          data_emissao: string | null
          data_pagamento: string | null
          data_vencimento: string
          descricao: string | null
          documento_pai_id: string | null
          empresa_id: string
          forma_pagamento: string | null
          forma_pagamento_dados: Json | null
          forma_pagamento_id: string | null
          fornecedor_id: string | null
          funcionario_id: string | null
          id: string
          motivo_estorno: string | null
          nome_abreviado_origem: string | null
          nota_fiscal_id: string | null
          observacoes: string | null
          origem_descricao: string | null
          origem_id: string | null
          origem_tabela: string | null
          origem_tipo: string
          parcela_numero: number | null
          parcela_total: number | null
          pedido_compra_id: string | null
          recorrencia_ciclo: number | null
          recorrencia_id: string | null
          saldo_restante: number | null
          status: string | null
          tipo: string
          tipo_baixa: string | null
          titulo: string | null
          updated_at: string
          valor: number
          valor_pago: number | null
        }
        Insert: {
          ativo?: boolean
          banco?: string | null
          cartao?: string | null
          cartao_fatura_id?: string | null
          cartao_id?: string | null
          centro_custo_id?: string | null
          cliente_id?: string | null
          codigo_fluxo_origem?: string | null
          conta_bancaria_id?: string | null
          conta_contabil_id?: string | null
          created_at?: string
          data_emissao?: string | null
          data_pagamento?: string | null
          data_vencimento?: string
          descricao?: string | null
          documento_pai_id?: string | null
          empresa_id?: string
          forma_pagamento?: string | null
          forma_pagamento_dados?: Json | null
          forma_pagamento_id?: string | null
          fornecedor_id?: string | null
          funcionario_id?: string | null
          id?: string
          motivo_estorno?: string | null
          nome_abreviado_origem?: string | null
          nota_fiscal_id?: string | null
          observacoes?: string | null
          origem_descricao?: string | null
          origem_id?: string | null
          origem_tabela?: string | null
          origem_tipo?: string
          parcela_numero?: number | null
          parcela_total?: number | null
          pedido_compra_id?: string | null
          recorrencia_ciclo?: number | null
          recorrencia_id?: string | null
          saldo_restante?: number | null
          status?: string | null
          tipo?: string
          tipo_baixa?: string | null
          titulo?: string | null
          updated_at?: string
          valor?: number
          valor_pago?: number | null
        }
        Update: {
          ativo?: boolean
          banco?: string | null
          cartao?: string | null
          cartao_fatura_id?: string | null
          cartao_id?: string | null
          centro_custo_id?: string | null
          cliente_id?: string | null
          codigo_fluxo_origem?: string | null
          conta_bancaria_id?: string | null
          conta_contabil_id?: string | null
          created_at?: string
          data_emissao?: string | null
          data_pagamento?: string | null
          data_vencimento?: string
          descricao?: string | null
          documento_pai_id?: string | null
          empresa_id?: string
          forma_pagamento?: string | null
          forma_pagamento_dados?: Json | null
          forma_pagamento_id?: string | null
          fornecedor_id?: string | null
          funcionario_id?: string | null
          id?: string
          motivo_estorno?: string | null
          nome_abreviado_origem?: string | null
          nota_fiscal_id?: string | null
          observacoes?: string | null
          origem_descricao?: string | null
          origem_id?: string | null
          origem_tabela?: string | null
          origem_tipo?: string
          parcela_numero?: number | null
          parcela_total?: number | null
          pedido_compra_id?: string | null
          recorrencia_ciclo?: number | null
          recorrencia_id?: string | null
          saldo_restante?: number | null
          status?: string | null
          tipo?: string
          tipo_baixa?: string | null
          titulo?: string | null
          updated_at?: string
          valor?: number
          valor_pago?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "financeiro_lancamentos_cartao_fatura_id_fkey"
            columns: ["cartao_fatura_id"]
            isOneToOne: false
            referencedRelation: "cartao_faturas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_lancamentos_cartao_id_fkey"
            columns: ["cartao_id"]
            isOneToOne: false
            referencedRelation: "cartoes_credito"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_lancamentos_centro_custo_id_fkey"
            columns: ["centro_custo_id"]
            isOneToOne: false
            referencedRelation: "centros_custo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_lancamentos_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_lancamentos_conta_bancaria_id_fkey"
            columns: ["conta_bancaria_id"]
            isOneToOne: false
            referencedRelation: "contas_bancarias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_lancamentos_conta_bancaria_id_fkey"
            columns: ["conta_bancaria_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_bancos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_lancamentos_conta_bancaria_id_fkey"
            columns: ["conta_bancaria_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_bancos_saldo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_lancamentos_conta_contabil_id_fkey"
            columns: ["conta_contabil_id"]
            isOneToOne: false
            referencedRelation: "contas_contabeis"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_lancamentos_documento_pai_id_fkey"
            columns: ["documento_pai_id"]
            isOneToOne: false
            referencedRelation: "financeiro_lancamentos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_lancamentos_documento_pai_id_fkey"
            columns: ["documento_pai_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_aging_cp"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_lancamentos_documento_pai_id_fkey"
            columns: ["documento_pai_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_aging_cr"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_lancamentos_forma_pagamento_id_fkey"
            columns: ["forma_pagamento_id"]
            isOneToOne: false
            referencedRelation: "formas_pagamento"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_lancamentos_fornecedor_id_fkey"
            columns: ["fornecedor_id"]
            isOneToOne: false
            referencedRelation: "fornecedores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_lancamentos_nota_fiscal_id_fkey"
            columns: ["nota_fiscal_id"]
            isOneToOne: false
            referencedRelation: "notas_fiscais"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_lancamentos_nota_fiscal_id_fkey"
            columns: ["nota_fiscal_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_comercial"
            referencedColumns: ["nf_id"]
          },
          {
            foreignKeyName: "financeiro_lancamentos_nota_fiscal_id_fkey"
            columns: ["nota_fiscal_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_fiscal"
            referencedColumns: ["nf_id"]
          },
          {
            foreignKeyName: "financeiro_lancamentos_pedido_compra_id_fkey"
            columns: ["pedido_compra_id"]
            isOneToOne: false
            referencedRelation: "pedidos_compra"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_lancamentos_pedido_compra_id_fkey"
            columns: ["pedido_compra_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_compras"
            referencedColumns: ["pedido_id"]
          },
          {
            foreignKeyName: "financeiro_lancamentos_pedido_compra_id_fkey"
            columns: ["pedido_compra_id"]
            isOneToOne: false
            referencedRelation: "vw_recebimentos_consolidado"
            referencedColumns: ["pedido_compra_id"]
          },
          {
            foreignKeyName: "financeiro_lancamentos_recorrencia_id_fkey"
            columns: ["recorrencia_id"]
            isOneToOne: false
            referencedRelation: "financeiro_recorrencias"
            referencedColumns: ["id"]
          },
        ]
      }
      financeiro_matching_feedback: {
        Row: {
          acao: string
          created_at: string
          empresa_id: string
          escolha_final_lancamento_id: string | null
          extrato_id: string | null
          id: string
          motivo: string | null
          sugestao_lancamento_id: string | null
          sugestao_score: number | null
          usuario_id: string | null
        }
        Insert: {
          acao: string
          created_at?: string
          empresa_id?: string
          escolha_final_lancamento_id?: string | null
          extrato_id?: string | null
          id?: string
          motivo?: string | null
          sugestao_lancamento_id?: string | null
          sugestao_score?: number | null
          usuario_id?: string | null
        }
        Update: {
          acao?: string
          created_at?: string
          empresa_id?: string
          escolha_final_lancamento_id?: string | null
          extrato_id?: string | null
          id?: string
          motivo?: string | null
          sugestao_lancamento_id?: string | null
          sugestao_score?: number | null
          usuario_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "financeiro_matching_feedback_extrato_id_fkey"
            columns: ["extrato_id"]
            isOneToOne: false
            referencedRelation: "financeiro_extrato_importacoes"
            referencedColumns: ["id"]
          },
        ]
      }
      financeiro_recorrencias: {
        Row: {
          ativo: boolean
          cartao_id: string | null
          centro_custo_id: string | null
          ciclos_gerados: number
          cliente_id: string | null
          conta_bancaria_id: string | null
          conta_contabil_id: string | null
          created_at: string
          data_fim: string | null
          data_inicio: string
          descricao: string
          dia_vencimento: number | null
          empresa_id: string | null
          forma_pagamento: string | null
          fornecedor_id: string | null
          id: string
          motivo_encerramento: string | null
          observacoes: string | null
          origem: string
          origem_id: string | null
          periodicidade: string
          proxima_geracao: string
          qtd_ciclos_max: number | null
          status: string
          tipo: string
          updated_at: string
          valor: number
        }
        Insert: {
          ativo?: boolean
          cartao_id?: string | null
          centro_custo_id?: string | null
          ciclos_gerados?: number
          cliente_id?: string | null
          conta_bancaria_id?: string | null
          conta_contabil_id?: string | null
          created_at?: string
          data_fim?: string | null
          data_inicio: string
          descricao: string
          dia_vencimento?: number | null
          empresa_id?: string | null
          forma_pagamento?: string | null
          fornecedor_id?: string | null
          id?: string
          motivo_encerramento?: string | null
          observacoes?: string | null
          origem?: string
          origem_id?: string | null
          periodicidade: string
          proxima_geracao: string
          qtd_ciclos_max?: number | null
          status?: string
          tipo: string
          updated_at?: string
          valor: number
        }
        Update: {
          ativo?: boolean
          cartao_id?: string | null
          centro_custo_id?: string | null
          ciclos_gerados?: number
          cliente_id?: string | null
          conta_bancaria_id?: string | null
          conta_contabil_id?: string | null
          created_at?: string
          data_fim?: string | null
          data_inicio?: string
          descricao?: string
          dia_vencimento?: number | null
          empresa_id?: string | null
          forma_pagamento?: string | null
          fornecedor_id?: string | null
          id?: string
          motivo_encerramento?: string | null
          observacoes?: string | null
          origem?: string
          origem_id?: string | null
          periodicidade?: string
          proxima_geracao?: string
          qtd_ciclos_max?: number | null
          status?: string
          tipo?: string
          updated_at?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "financeiro_recorrencias_cartao_id_fkey"
            columns: ["cartao_id"]
            isOneToOne: false
            referencedRelation: "cartoes_credito"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_recorrencias_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_recorrencias_conta_bancaria_id_fkey"
            columns: ["conta_bancaria_id"]
            isOneToOne: false
            referencedRelation: "contas_bancarias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_recorrencias_conta_bancaria_id_fkey"
            columns: ["conta_bancaria_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_bancos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_recorrencias_conta_bancaria_id_fkey"
            columns: ["conta_bancaria_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_bancos_saldo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_recorrencias_conta_contabil_id_fkey"
            columns: ["conta_contabil_id"]
            isOneToOne: false
            referencedRelation: "contas_contabeis"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_recorrencias_fornecedor_id_fkey"
            columns: ["fornecedor_id"]
            isOneToOne: false
            referencedRelation: "fornecedores"
            referencedColumns: ["id"]
          },
        ]
      }
      financeiro_regras: {
        Row: {
          aplica_centro_custo_id: string | null
          aplica_conta_contabil_id: string | null
          aplica_fornecedor_id: string | null
          ativo: boolean
          created_at: string
          criado_por: string | null
          empresa_id: string
          id: string
          nome: string
          padrao: string
          padrao_tipo: string
          prioridade: number
          quando_tipo: string
          updated_at: string
        }
        Insert: {
          aplica_centro_custo_id?: string | null
          aplica_conta_contabil_id?: string | null
          aplica_fornecedor_id?: string | null
          ativo?: boolean
          created_at?: string
          criado_por?: string | null
          empresa_id?: string
          id?: string
          nome: string
          padrao: string
          padrao_tipo?: string
          prioridade?: number
          quando_tipo?: string
          updated_at?: string
        }
        Update: {
          aplica_centro_custo_id?: string | null
          aplica_conta_contabil_id?: string | null
          aplica_fornecedor_id?: string | null
          ativo?: boolean
          created_at?: string
          criado_por?: string | null
          empresa_id?: string
          id?: string
          nome?: string
          padrao?: string
          padrao_tipo?: string
          prioridade?: number
          quando_tipo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "financeiro_regras_aplica_centro_custo_id_fkey"
            columns: ["aplica_centro_custo_id"]
            isOneToOne: false
            referencedRelation: "centros_custo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_regras_aplica_conta_contabil_id_fkey"
            columns: ["aplica_conta_contabil_id"]
            isOneToOne: false
            referencedRelation: "contas_contabeis"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_regras_aplica_fornecedor_id_fkey"
            columns: ["aplica_fornecedor_id"]
            isOneToOne: false
            referencedRelation: "fornecedores"
            referencedColumns: ["id"]
          },
        ]
      }
      fiscal_auditoria: {
        Row: {
          ator: string | null
          chave_acesso: string | null
          correlation_id: string | null
          cstat: string | null
          documento: string | null
          duracao_ms: number | null
          empresa_id: string | null
          endpoint_url: string | null
          id: string
          operacao: string
          payload_extra: Json | null
          request_hash: string | null
          response_status: number | null
          retryable: boolean | null
          tentativa: number | null
          timestamp: string
          xmotivo: string | null
        }
        Insert: {
          ator?: string | null
          chave_acesso?: string | null
          correlation_id?: string | null
          cstat?: string | null
          documento?: string | null
          duracao_ms?: number | null
          empresa_id?: string | null
          endpoint_url?: string | null
          id?: string
          operacao: string
          payload_extra?: Json | null
          request_hash?: string | null
          response_status?: number | null
          retryable?: boolean | null
          tentativa?: number | null
          timestamp?: string
          xmotivo?: string | null
        }
        Update: {
          ator?: string | null
          chave_acesso?: string | null
          correlation_id?: string | null
          cstat?: string | null
          documento?: string | null
          duracao_ms?: number | null
          empresa_id?: string | null
          endpoint_url?: string | null
          id?: string
          operacao?: string
          payload_extra?: Json | null
          request_hash?: string | null
          response_status?: number | null
          retryable?: boolean | null
          tentativa?: number | null
          timestamp?: string
          xmotivo?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fiscal_auditoria_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
      fiscal_certificado_metadata: {
        Row: {
          atualizado_em: string
          cnpj: string | null
          created_at: string
          empresa_id: string
          id: string
          razao_social: string | null
          serial: string | null
          storage_path: string | null
          subject_cn: string | null
          updated_at: string
          validade_fim: string | null
          validade_inicio: string | null
          vault_secret_name: string | null
        }
        Insert: {
          atualizado_em?: string
          cnpj?: string | null
          created_at?: string
          empresa_id: string
          id?: string
          razao_social?: string | null
          serial?: string | null
          storage_path?: string | null
          subject_cn?: string | null
          updated_at?: string
          validade_fim?: string | null
          validade_inicio?: string | null
          vault_secret_name?: string | null
        }
        Update: {
          atualizado_em?: string
          cnpj?: string | null
          created_at?: string
          empresa_id?: string
          id?: string
          razao_social?: string | null
          serial?: string | null
          storage_path?: string | null
          subject_cn?: string | null
          updated_at?: string
          validade_fim?: string | null
          validade_inicio?: string | null
          vault_secret_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fiscal_certificado_metadata_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: true
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
      fiscal_circuit_state: {
        Row: {
          aberto_desde: string | null
          ambiente: number
          estado: string
          falhas_seguidas: number
          id: string
          servico: string
          uf: string
          ultima_verificacao: string
          updated_at: string
        }
        Insert: {
          aberto_desde?: string | null
          ambiente: number
          estado?: string
          falhas_seguidas?: number
          id?: string
          servico: string
          uf: string
          ultima_verificacao?: string
          updated_at?: string
        }
        Update: {
          aberto_desde?: string | null
          ambiente?: number
          estado?: string
          falhas_seguidas?: number
          id?: string
          servico?: string
          uf?: string
          ultima_verificacao?: string
          updated_at?: string
        }
        Relationships: []
      }
      fiscal_endpoints: {
        Row: {
          ambiente: number
          atualizado_em: string
          created_at: string
          deleted_at: string | null
          documento: string
          fonte: string | null
          id: string
          servico: string
          uf: string
          updated_at: string
          url: string
          versao: string
        }
        Insert: {
          ambiente: number
          atualizado_em?: string
          created_at?: string
          deleted_at?: string | null
          documento: string
          fonte?: string | null
          id?: string
          servico: string
          uf: string
          updated_at?: string
          url: string
          versao: string
        }
        Update: {
          ambiente?: number
          atualizado_em?: string
          created_at?: string
          deleted_at?: string | null
          documento?: string
          fonte?: string | null
          id?: string
          servico?: string
          uf?: string
          updated_at?: string
          url?: string
          versao?: string
        }
        Relationships: []
      }
      fiscal_idempotency: {
        Row: {
          created_at: string
          empresa_id: string
          expira_em: string
          id: string
          key: string
          response_hash: string | null
          response_status: number | null
        }
        Insert: {
          created_at?: string
          empresa_id: string
          expira_em?: string
          id?: string
          key: string
          response_hash?: string | null
          response_status?: number | null
        }
        Update: {
          created_at?: string
          empresa_id?: string
          expira_em?: string
          id?: string
          key?: string
          response_hash?: string | null
          response_status?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "fiscal_idempotency_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
      fiscal_runtime_config: {
        Row: {
          contingencia_habilitada: boolean
          created_at: string
          empresa_id: string | null
          id: string
          parallelism: Json
          politica_retry: Json
          sync_auto_ciencia: boolean
          timeout_autorizacao_ms: number
          timeout_status_ms: number
          updated_at: string
        }
        Insert: {
          contingencia_habilitada?: boolean
          created_at?: string
          empresa_id?: string | null
          id?: string
          parallelism?: Json
          politica_retry?: Json
          sync_auto_ciencia?: boolean
          timeout_autorizacao_ms?: number
          timeout_status_ms?: number
          updated_at?: string
        }
        Update: {
          contingencia_habilitada?: boolean
          created_at?: string
          empresa_id?: string | null
          id?: string
          parallelism?: Json
          politica_retry?: Json
          sync_auto_ciencia?: boolean
          timeout_autorizacao_ms?: number
          timeout_status_ms?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "fiscal_runtime_config_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
      fiscal_schemas_pl: {
        Row: {
          created_at: string
          documento: string
          id: string
          notas: string | null
          storage_prefix: string
          updated_at: string
          versao_pl: string
          vigente_ate: string | null
          vigente_de: string
        }
        Insert: {
          created_at?: string
          documento: string
          id?: string
          notas?: string | null
          storage_prefix: string
          updated_at?: string
          versao_pl: string
          vigente_ate?: string | null
          vigente_de: string
        }
        Update: {
          created_at?: string
          documento?: string
          id?: string
          notas?: string | null
          storage_prefix?: string
          updated_at?: string
          versao_pl?: string
          vigente_ate?: string | null
          vigente_de?: string
        }
        Relationships: []
      }
      fiscal_telemetria: {
        Row: {
          action: string
          ambiente: string | null
          cnpj: string | null
          created_at: string
          cstat: string | null
          detalhes: Json | null
          erro: string | null
          funcao: string
          id: string
          latencia_ms: number | null
          sucesso: boolean
          xmotivo: string | null
        }
        Insert: {
          action: string
          ambiente?: string | null
          cnpj?: string | null
          created_at?: string
          cstat?: string | null
          detalhes?: Json | null
          erro?: string | null
          funcao: string
          id?: string
          latencia_ms?: number | null
          sucesso: boolean
          xmotivo?: string | null
        }
        Update: {
          action?: string
          ambiente?: string | null
          cnpj?: string | null
          created_at?: string
          cstat?: string | null
          detalhes?: Json | null
          erro?: string | null
          funcao?: string
          id?: string
          latencia_ms?: number | null
          sucesso?: boolean
          xmotivo?: string | null
        }
        Relationships: []
      }
      folha_pagamento: {
        Row: {
          competencia: string
          created_at: string
          descontos: number | null
          empresa_id: string
          financeiro_gerado: boolean | null
          funcionario_id: string
          id: string
          observacoes: string | null
          proventos: number | null
          salario_base: number | null
          status: string | null
          valor_liquido: number | null
        }
        Insert: {
          competencia: string
          created_at?: string
          descontos?: number | null
          empresa_id?: string
          financeiro_gerado?: boolean | null
          funcionario_id: string
          id?: string
          observacoes?: string | null
          proventos?: number | null
          salario_base?: number | null
          status?: string | null
          valor_liquido?: number | null
        }
        Update: {
          competencia?: string
          created_at?: string
          descontos?: number | null
          empresa_id?: string
          financeiro_gerado?: boolean | null
          funcionario_id?: string
          id?: string
          observacoes?: string | null
          proventos?: number | null
          salario_base?: number | null
          status?: string | null
          valor_liquido?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "folha_pagamento_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "folha_pagamento_funcionario_id_fkey"
            columns: ["funcionario_id"]
            isOneToOne: false
            referencedRelation: "funcionarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "folha_pagamento_funcionario_id_fkey"
            columns: ["funcionario_id"]
            isOneToOne: false
            referencedRelation: "funcionarios_basico"
            referencedColumns: ["id"]
          },
        ]
      }
      formas_pagamento: {
        Row: {
          ativo: boolean
          created_at: string
          descricao: string
          gera_financeiro: boolean | null
          id: string
          intervalos_dias: Json | null
          observacoes: string | null
          parcelas: number | null
          prazo_dias: number | null
          tipo: string | null
        }
        Insert: {
          ativo?: boolean
          created_at?: string
          descricao: string
          gera_financeiro?: boolean | null
          id?: string
          intervalos_dias?: Json | null
          observacoes?: string | null
          parcelas?: number | null
          prazo_dias?: number | null
          tipo?: string | null
        }
        Update: {
          ativo?: boolean
          created_at?: string
          descricao?: string
          gera_financeiro?: boolean | null
          id?: string
          intervalos_dias?: Json | null
          observacoes?: string | null
          parcelas?: number | null
          prazo_dias?: number | null
          tipo?: string | null
        }
        Relationships: []
      }
      fornecedores: {
        Row: {
          ativo: boolean
          bairro: string | null
          cadastro_status: string
          celular: string | null
          cep: string | null
          cidade: string | null
          codigo_ibge_municipio: string | null
          codigo_legado: string | null
          complemento: string | null
          consentimento_lgpd_em: string | null
          contato: string | null
          cpf_cnpj: string | null
          created_at: string
          deleted_at: string | null
          deleted_by: string | null
          email: string | null
          empresa_id: string
          id: string
          inscricao_estadual: string | null
          logradouro: string | null
          motivo_inativacao: string | null
          municipio_nome: string | null
          nome_fantasia: string | null
          nome_razao_social: string
          numero: string | null
          observacoes: string | null
          origem: string
          pais: string | null
          prazo_padrao: number | null
          telefone: string | null
          tipo_pessoa: string
          transportadora: boolean
          uf: string | null
          updated_at: string
        }
        Insert: {
          ativo?: boolean
          bairro?: string | null
          cadastro_status?: string
          celular?: string | null
          cep?: string | null
          cidade?: string | null
          codigo_ibge_municipio?: string | null
          codigo_legado?: string | null
          complemento?: string | null
          consentimento_lgpd_em?: string | null
          contato?: string | null
          cpf_cnpj?: string | null
          created_at?: string
          deleted_at?: string | null
          deleted_by?: string | null
          email?: string | null
          empresa_id?: string
          id?: string
          inscricao_estadual?: string | null
          logradouro?: string | null
          motivo_inativacao?: string | null
          municipio_nome?: string | null
          nome_fantasia?: string | null
          nome_razao_social: string
          numero?: string | null
          observacoes?: string | null
          origem?: string
          pais?: string | null
          prazo_padrao?: number | null
          telefone?: string | null
          tipo_pessoa?: string
          transportadora?: boolean
          uf?: string | null
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          bairro?: string | null
          cadastro_status?: string
          celular?: string | null
          cep?: string | null
          cidade?: string | null
          codigo_ibge_municipio?: string | null
          codigo_legado?: string | null
          complemento?: string | null
          consentimento_lgpd_em?: string | null
          contato?: string | null
          cpf_cnpj?: string | null
          created_at?: string
          deleted_at?: string | null
          deleted_by?: string | null
          email?: string | null
          empresa_id?: string
          id?: string
          inscricao_estadual?: string | null
          logradouro?: string | null
          motivo_inativacao?: string | null
          municipio_nome?: string | null
          nome_fantasia?: string | null
          nome_razao_social?: string
          numero?: string | null
          observacoes?: string | null
          origem?: string
          pais?: string | null
          prazo_padrao?: number | null
          telefone?: string | null
          tipo_pessoa?: string
          transportadora?: boolean
          uf?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "fornecedores_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
      frete_simulacoes: {
        Row: {
          altura_cm: number | null
          cep_destino: string | null
          cep_origem: string | null
          cliente_id: string | null
          comprimento_cm: number | null
          created_at: string
          empresa_id: string
          id: string
          largura_cm: number | null
          observacoes: string | null
          opcao_escolhida_id: string | null
          origem_id: string
          origem_tipo: string
          peso_total: number | null
          status: string
          updated_at: string
          valor_mercadoria: number | null
          volumes: number | null
        }
        Insert: {
          altura_cm?: number | null
          cep_destino?: string | null
          cep_origem?: string | null
          cliente_id?: string | null
          comprimento_cm?: number | null
          created_at?: string
          empresa_id?: string
          id?: string
          largura_cm?: number | null
          observacoes?: string | null
          opcao_escolhida_id?: string | null
          origem_id: string
          origem_tipo: string
          peso_total?: number | null
          status?: string
          updated_at?: string
          valor_mercadoria?: number | null
          volumes?: number | null
        }
        Update: {
          altura_cm?: number | null
          cep_destino?: string | null
          cep_origem?: string | null
          cliente_id?: string | null
          comprimento_cm?: number | null
          created_at?: string
          empresa_id?: string
          id?: string
          largura_cm?: number | null
          observacoes?: string | null
          opcao_escolhida_id?: string | null
          origem_id?: string
          origem_tipo?: string
          peso_total?: number | null
          status?: string
          updated_at?: string
          valor_mercadoria?: number | null
          volumes?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "frete_simulacoes_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "frete_simulacoes_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "frete_simulacoes_opcao_escolhida_fkey"
            columns: ["opcao_escolhida_id"]
            isOneToOne: false
            referencedRelation: "frete_simulacoes_opcoes"
            referencedColumns: ["id"]
          },
        ]
      }
      frete_simulacoes_opcoes: {
        Row: {
          codigo: string | null
          created_at: string
          fonte: string
          id: string
          modalidade: string | null
          observacoes: string | null
          payload_raw: Json | null
          prazo_dias: number | null
          selecionada: boolean
          servico: string | null
          simulacao_id: string
          transportadora_id: string | null
          valor_adicional: number | null
          valor_frete: number
          valor_total: number
        }
        Insert: {
          codigo?: string | null
          created_at?: string
          fonte: string
          id?: string
          modalidade?: string | null
          observacoes?: string | null
          payload_raw?: Json | null
          prazo_dias?: number | null
          selecionada?: boolean
          servico?: string | null
          simulacao_id: string
          transportadora_id?: string | null
          valor_adicional?: number | null
          valor_frete?: number
          valor_total?: number
        }
        Update: {
          codigo?: string | null
          created_at?: string
          fonte?: string
          id?: string
          modalidade?: string | null
          observacoes?: string | null
          payload_raw?: Json | null
          prazo_dias?: number | null
          selecionada?: boolean
          servico?: string | null
          simulacao_id?: string
          transportadora_id?: string | null
          valor_adicional?: number | null
          valor_frete?: number
          valor_total?: number
        }
        Relationships: [
          {
            foreignKeyName: "frete_simulacoes_opcoes_simulacao_id_fkey"
            columns: ["simulacao_id"]
            isOneToOne: false
            referencedRelation: "frete_simulacoes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "frete_simulacoes_opcoes_transportadora_id_fkey"
            columns: ["transportadora_id"]
            isOneToOne: false
            referencedRelation: "transportadoras"
            referencedColumns: ["id"]
          },
        ]
      }
      funcionarios: {
        Row: {
          ativo: boolean
          cargo: string | null
          consentimento_lgpd_em: string | null
          cpf: string | null
          created_at: string
          data_admissao: string | null
          data_demissao: string | null
          deleted_at: string | null
          deleted_by: string | null
          departamento: string | null
          empresa_id: string
          id: string
          motivo_inativacao: string | null
          nome: string
          observacoes: string | null
          salario_base: number | null
          tipo_contrato: string | null
          updated_at: string
        }
        Insert: {
          ativo?: boolean
          cargo?: string | null
          consentimento_lgpd_em?: string | null
          cpf?: string | null
          created_at?: string
          data_admissao?: string | null
          data_demissao?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          departamento?: string | null
          empresa_id?: string
          id?: string
          motivo_inativacao?: string | null
          nome: string
          observacoes?: string | null
          salario_base?: number | null
          tipo_contrato?: string | null
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          cargo?: string | null
          consentimento_lgpd_em?: string | null
          cpf?: string | null
          created_at?: string
          data_admissao?: string | null
          data_demissao?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          departamento?: string | null
          empresa_id?: string
          id?: string
          motivo_inativacao?: string | null
          nome?: string
          observacoes?: string | null
          salario_base?: number | null
          tipo_contrato?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "funcionarios_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
      grupos_economicos: {
        Row: {
          ativo: boolean
          created_at: string
          empresa_matriz_id: string | null
          id: string
          nome: string
          observacoes: string | null
        }
        Insert: {
          ativo?: boolean
          created_at?: string
          empresa_matriz_id?: string | null
          id?: string
          nome: string
          observacoes?: string | null
        }
        Update: {
          ativo?: boolean
          created_at?: string
          empresa_matriz_id?: string | null
          id?: string
          nome?: string
          observacoes?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "grupos_economicos_matriz_fkey"
            columns: ["empresa_matriz_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
        ]
      }
      grupos_produto: {
        Row: {
          ativo: boolean
          aviso_interno: string | null
          conta_contabil_id: string | null
          created_at: string
          descricao: string | null
          id: string
          nome: string
          sigla: string | null
        }
        Insert: {
          ativo?: boolean
          aviso_interno?: string | null
          conta_contabil_id?: string | null
          created_at?: string
          descricao?: string | null
          id?: string
          nome: string
          sigla?: string | null
        }
        Update: {
          ativo?: boolean
          aviso_interno?: string | null
          conta_contabil_id?: string | null
          created_at?: string
          descricao?: string | null
          id?: string
          nome?: string
          sigla?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "grupos_produto_conta_contabil_id_fkey"
            columns: ["conta_contabil_id"]
            isOneToOne: false
            referencedRelation: "contas_contabeis"
            referencedColumns: ["id"]
          },
        ]
      }
      grupos_produto_sku_seq: {
        Row: {
          grupo_id: string
          ultimo_numero: number
        }
        Insert: {
          grupo_id: string
          ultimo_numero?: number
        }
        Update: {
          grupo_id?: string
          ultimo_numero?: number
        }
        Relationships: [
          {
            foreignKeyName: "grupos_produto_sku_seq_grupo_id_fkey"
            columns: ["grupo_id"]
            isOneToOne: true
            referencedRelation: "grupos_produto"
            referencedColumns: ["id"]
          },
        ]
      }
      help_feedback: {
        Row: {
          comment: string | null
          created_at: string
          helpful: boolean
          id: string
          route: string
          user_id: string | null
        }
        Insert: {
          comment?: string | null
          created_at?: string
          helpful: boolean
          id?: string
          route: string
          user_id?: string | null
        }
        Update: {
          comment?: string | null
          created_at?: string
          helpful?: boolean
          id?: string
          route?: string
          user_id?: string | null
        }
        Relationships: []
      }
      help_progress: {
        Row: {
          disabled_first_visit: boolean
          seen_tours: string[]
          updated_at: string
          user_id: string
        }
        Insert: {
          disabled_first_visit?: boolean
          seen_tours?: string[]
          updated_at?: string
          user_id: string
        }
        Update: {
          disabled_first_visit?: boolean
          seen_tours?: string[]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      ibge_municipios: {
        Row: {
          codigo_ibge: string
          nome: string
          uf: string
        }
        Insert: {
          codigo_ibge: string
          nome: string
          uf: string
        }
        Update: {
          codigo_ibge?: string
          nome?: string
          uf?: string
        }
        Relationships: []
      }
      importacao_logs: {
        Row: {
          created_at: string
          etapa: string | null
          id: string
          lote_id: string | null
          mensagem: string | null
          nivel: string | null
        }
        Insert: {
          created_at?: string
          etapa?: string | null
          id?: string
          lote_id?: string | null
          mensagem?: string | null
          nivel?: string | null
        }
        Update: {
          created_at?: string
          etapa?: string | null
          id?: string
          lote_id?: string | null
          mensagem?: string | null
          nivel?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "importacao_logs_lote_id_fkey"
            columns: ["lote_id"]
            isOneToOne: false
            referencedRelation: "importacao_lotes"
            referencedColumns: ["id"]
          },
        ]
      }
      importacao_lotes: {
        Row: {
          arquivo_nome: string | null
          created_at: string
          erros: Json | null
          fase: string | null
          hash_conteudo: string | null
          id: string
          registros_atualizados: number | null
          registros_duplicados: number | null
          registros_erro: number | null
          registros_ignorados: number | null
          registros_sucesso: number | null
          resumo: Json | null
          status: string | null
          tipo: string
          total_registros: number | null
          updated_at: string
          usuario_id: string | null
        }
        Insert: {
          arquivo_nome?: string | null
          created_at?: string
          erros?: Json | null
          fase?: string | null
          hash_conteudo?: string | null
          id?: string
          registros_atualizados?: number | null
          registros_duplicados?: number | null
          registros_erro?: number | null
          registros_ignorados?: number | null
          registros_sucesso?: number | null
          resumo?: Json | null
          status?: string | null
          tipo: string
          total_registros?: number | null
          updated_at?: string
          usuario_id?: string | null
        }
        Update: {
          arquivo_nome?: string | null
          created_at?: string
          erros?: Json | null
          fase?: string | null
          hash_conteudo?: string | null
          id?: string
          registros_atualizados?: number | null
          registros_duplicados?: number | null
          registros_erro?: number | null
          registros_ignorados?: number | null
          registros_sucesso?: number | null
          resumo?: Json | null
          status?: string | null
          tipo?: string
          total_registros?: number | null
          updated_at?: string
          usuario_id?: string | null
        }
        Relationships: []
      }
      inutilizacoes_numeracao: {
        Row: {
          ano: number
          created_at: string
          data_evento: string | null
          id: string
          justificativa: string
          modelo: string
          motivo_retorno: string | null
          numero_final: number
          numero_inicial: number
          protocolo: string | null
          serie: number
          status_sefaz: string
          updated_at: string
          usuario_id: string | null
          xml_envio: string | null
          xml_retorno: string | null
        }
        Insert: {
          ano: number
          created_at?: string
          data_evento?: string | null
          id?: string
          justificativa: string
          modelo?: string
          motivo_retorno?: string | null
          numero_final: number
          numero_inicial: number
          protocolo?: string | null
          serie: number
          status_sefaz?: string
          updated_at?: string
          usuario_id?: string | null
          xml_envio?: string | null
          xml_retorno?: string | null
        }
        Update: {
          ano?: number
          created_at?: string
          data_evento?: string | null
          id?: string
          justificativa?: string
          modelo?: string
          motivo_retorno?: string | null
          numero_final?: number
          numero_inicial?: number
          protocolo?: string | null
          serie?: number
          status_sefaz?: string
          updated_at?: string
          usuario_id?: string | null
          xml_envio?: string | null
          xml_retorno?: string | null
        }
        Relationships: []
      }
      invites: {
        Row: {
          created_at: string
          created_by: string | null
          email: string
          expires_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          token: string
          used_at: string | null
          used_by: string | null
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          email: string
          expires_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          token: string
          used_at?: string | null
          used_by?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          email?: string
          expires_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          token?: string
          used_at?: string | null
          used_by?: string | null
        }
        Relationships: []
      }
      lgpd_solicitacoes: {
        Row: {
          concluido_em: string | null
          created_at: string
          id: string
          motivo: string | null
          payload: Json | null
          solicitado_por: string | null
          status: string
          tipo: string
          titular_descricao: string | null
          titular_id: string
          titular_tipo: string
          updated_at: string
        }
        Insert: {
          concluido_em?: string | null
          created_at?: string
          id?: string
          motivo?: string | null
          payload?: Json | null
          solicitado_por?: string | null
          status?: string
          tipo: string
          titular_descricao?: string | null
          titular_id: string
          titular_tipo: string
          updated_at?: string
        }
        Update: {
          concluido_em?: string | null
          created_at?: string
          id?: string
          motivo?: string | null
          payload?: Json | null
          solicitado_por?: string | null
          status?: string
          tipo?: string
          titular_descricao?: string | null
          titular_id?: string
          titular_tipo?: string
          updated_at?: string
        }
        Relationships: []
      }
      mapeamento_gerencial_contas: {
        Row: {
          ativo: boolean | null
          conta_contabil_id: string
          created_at: string | null
          grupo_aging: string | null
          grupo_banco: string | null
          grupo_capital_giro: string | null
          grupo_debt: string | null
          grupo_fluxo_caixa: string | null
          grupo_resultado_financeiro: string | null
          grupo_tributo: string | null
          id: string
          linha_dre: string | null
          linha_gerencial: string | null
          sinal_padrao: number | null
          updated_at: string | null
        }
        Insert: {
          ativo?: boolean | null
          conta_contabil_id: string
          created_at?: string | null
          grupo_aging?: string | null
          grupo_banco?: string | null
          grupo_capital_giro?: string | null
          grupo_debt?: string | null
          grupo_fluxo_caixa?: string | null
          grupo_resultado_financeiro?: string | null
          grupo_tributo?: string | null
          id?: string
          linha_dre?: string | null
          linha_gerencial?: string | null
          sinal_padrao?: number | null
          updated_at?: string | null
        }
        Update: {
          ativo?: boolean | null
          conta_contabil_id?: string
          created_at?: string | null
          grupo_aging?: string | null
          grupo_banco?: string | null
          grupo_capital_giro?: string | null
          grupo_debt?: string | null
          grupo_fluxo_caixa?: string | null
          grupo_resultado_financeiro?: string | null
          grupo_tributo?: string | null
          id?: string
          linha_dre?: string | null
          linha_gerencial?: string | null
          sinal_padrao?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      matriz_fiscal: {
        Row: {
          aliquota_cofins: number
          aliquota_fcp: number
          aliquota_icms: number
          aliquota_ipi: number
          aliquota_pis: number
          ativo: boolean
          cfop: string
          created_at: string
          crt: string
          cst_cofins: string
          cst_csosn: string
          cst_ipi: string | null
          cst_pis: string
          id: string
          ncm_prefixo: string | null
          nome: string
          origem_mercadoria: string
          prioridade: number
          reducao_bc_icms: number
          tipo_operacao: string
          uf_destino: string
          uf_origem: string
          updated_at: string
        }
        Insert: {
          aliquota_cofins?: number
          aliquota_fcp?: number
          aliquota_icms?: number
          aliquota_ipi?: number
          aliquota_pis?: number
          ativo?: boolean
          cfop: string
          created_at?: string
          crt: string
          cst_cofins?: string
          cst_csosn: string
          cst_ipi?: string | null
          cst_pis?: string
          id?: string
          ncm_prefixo?: string | null
          nome: string
          origem_mercadoria?: string
          prioridade?: number
          reducao_bc_icms?: number
          tipo_operacao?: string
          uf_destino: string
          uf_origem: string
          updated_at?: string
        }
        Update: {
          aliquota_cofins?: number
          aliquota_fcp?: number
          aliquota_icms?: number
          aliquota_ipi?: number
          aliquota_pis?: number
          ativo?: boolean
          cfop?: string
          created_at?: string
          crt?: string
          cst_cofins?: string
          cst_csosn?: string
          cst_ipi?: string | null
          cst_pis?: string
          id?: string
          ncm_prefixo?: string | null
          nome?: string
          origem_mercadoria?: string
          prioridade?: number
          reducao_bc_icms?: number
          tipo_operacao?: string
          uf_destino?: string
          uf_origem?: string
          updated_at?: string
        }
        Relationships: []
      }
      naturezas_operacao: {
        Row: {
          ativo: boolean
          cfop_dentro_uf: string | null
          cfop_fora_uf: string | null
          codigo: string
          created_at: string
          descricao: string
          finalidade: string
          gera_financeiro: boolean
          id: string
          movimenta_estoque: boolean
          observacoes: string | null
          tipo_operacao: string
          updated_at: string
        }
        Insert: {
          ativo?: boolean
          cfop_dentro_uf?: string | null
          cfop_fora_uf?: string | null
          codigo: string
          created_at?: string
          descricao: string
          finalidade?: string
          gera_financeiro?: boolean
          id?: string
          movimenta_estoque?: boolean
          observacoes?: string | null
          tipo_operacao?: string
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          cfop_dentro_uf?: string | null
          cfop_fora_uf?: string | null
          codigo?: string
          created_at?: string
          descricao?: string
          finalidade?: string
          gera_financeiro?: boolean
          id?: string
          movimenta_estoque?: boolean
          observacoes?: string | null
          tipo_operacao?: string
          updated_at?: string
        }
        Relationships: []
      }
      nfe_distdfe_sync: {
        Row: {
          ambiente: string
          cnpj: string
          created_at: string
          id: string
          max_nsu: string | null
          ultima_qtd_docs: number
          ultima_resposta_cstat: string | null
          ultima_resposta_xmotivo: string | null
          ultima_sync_at: string | null
          ultimo_nsu: string
          updated_at: string
        }
        Insert: {
          ambiente?: string
          cnpj: string
          created_at?: string
          id?: string
          max_nsu?: string | null
          ultima_qtd_docs?: number
          ultima_resposta_cstat?: string | null
          ultima_resposta_xmotivo?: string | null
          ultima_sync_at?: string | null
          ultimo_nsu?: string
          updated_at?: string
        }
        Update: {
          ambiente?: string
          cnpj?: string
          created_at?: string
          id?: string
          max_nsu?: string | null
          ultima_qtd_docs?: number
          ultima_resposta_cstat?: string | null
          ultima_resposta_xmotivo?: string | null
          ultima_sync_at?: string | null
          ultimo_nsu?: string
          updated_at?: string
        }
        Relationships: []
      }
      nfe_distribuicao: {
        Row: {
          cancelamento_protocolo: string | null
          cancelamento_recebido_at: string | null
          chave_acesso: string
          ciencia_automatica_at: string | null
          cnpj_destinatario: string | null
          cnpj_emitente: string | null
          created_at: string
          data_emissao: string | null
          data_manifestacao: string | null
          data_processamento: string | null
          financeiro_lancamento_id: string | null
          fornecedor_id: string | null
          id: string
          ie_emitente: string | null
          natureza_operacao: string | null
          nome_destinatario: string | null
          nome_emitente: string | null
          nota_fiscal_id: string | null
          nsu: string | null
          numero: string | null
          observacao: string | null
          processado: boolean
          protocolo_autorizacao: string | null
          serie: string | null
          status_manifestacao: string
          tipo_documento: string
          uf_emitente: string | null
          updated_at: string
          usuario_id: string | null
          valor_icms: number | null
          valor_ipi: number | null
          valor_total: number | null
          xml_importado: boolean
          xml_nfe: string | null
        }
        Insert: {
          cancelamento_protocolo?: string | null
          cancelamento_recebido_at?: string | null
          chave_acesso: string
          ciencia_automatica_at?: string | null
          cnpj_destinatario?: string | null
          cnpj_emitente?: string | null
          created_at?: string
          data_emissao?: string | null
          data_manifestacao?: string | null
          data_processamento?: string | null
          financeiro_lancamento_id?: string | null
          fornecedor_id?: string | null
          id?: string
          ie_emitente?: string | null
          natureza_operacao?: string | null
          nome_destinatario?: string | null
          nome_emitente?: string | null
          nota_fiscal_id?: string | null
          nsu?: string | null
          numero?: string | null
          observacao?: string | null
          processado?: boolean
          protocolo_autorizacao?: string | null
          serie?: string | null
          status_manifestacao?: string
          tipo_documento?: string
          uf_emitente?: string | null
          updated_at?: string
          usuario_id?: string | null
          valor_icms?: number | null
          valor_ipi?: number | null
          valor_total?: number | null
          xml_importado?: boolean
          xml_nfe?: string | null
        }
        Update: {
          cancelamento_protocolo?: string | null
          cancelamento_recebido_at?: string | null
          chave_acesso?: string
          ciencia_automatica_at?: string | null
          cnpj_destinatario?: string | null
          cnpj_emitente?: string | null
          created_at?: string
          data_emissao?: string | null
          data_manifestacao?: string | null
          data_processamento?: string | null
          financeiro_lancamento_id?: string | null
          fornecedor_id?: string | null
          id?: string
          ie_emitente?: string | null
          natureza_operacao?: string | null
          nome_destinatario?: string | null
          nome_emitente?: string | null
          nota_fiscal_id?: string | null
          nsu?: string | null
          numero?: string | null
          observacao?: string | null
          processado?: boolean
          protocolo_autorizacao?: string | null
          serie?: string | null
          status_manifestacao?: string
          tipo_documento?: string
          uf_emitente?: string | null
          updated_at?: string
          usuario_id?: string | null
          valor_icms?: number | null
          valor_ipi?: number | null
          valor_total?: number | null
          xml_importado?: boolean
          xml_nfe?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "nfe_distribuicao_financeiro_lancamento_id_fkey"
            columns: ["financeiro_lancamento_id"]
            isOneToOne: false
            referencedRelation: "financeiro_lancamentos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "nfe_distribuicao_financeiro_lancamento_id_fkey"
            columns: ["financeiro_lancamento_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_aging_cp"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "nfe_distribuicao_financeiro_lancamento_id_fkey"
            columns: ["financeiro_lancamento_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_aging_cr"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "nfe_distribuicao_fornecedor_id_fkey"
            columns: ["fornecedor_id"]
            isOneToOne: false
            referencedRelation: "fornecedores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "nfe_distribuicao_nota_fiscal_id_fkey"
            columns: ["nota_fiscal_id"]
            isOneToOne: false
            referencedRelation: "notas_fiscais"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "nfe_distribuicao_nota_fiscal_id_fkey"
            columns: ["nota_fiscal_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_comercial"
            referencedColumns: ["nf_id"]
          },
          {
            foreignKeyName: "nfe_distribuicao_nota_fiscal_id_fkey"
            columns: ["nota_fiscal_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_fiscal"
            referencedColumns: ["nf_id"]
          },
        ]
      }
      nfe_distribuicao_itens: {
        Row: {
          cfop: string | null
          codigo: string | null
          created_at: string
          descricao: string
          id: string
          ncm: string | null
          nfe_distribuicao_id: string
          numero_item: number
          produto_id: string | null
          quantidade: number
          unidade: string | null
          valor_total: number
          valor_unitario: number
        }
        Insert: {
          cfop?: string | null
          codigo?: string | null
          created_at?: string
          descricao: string
          id?: string
          ncm?: string | null
          nfe_distribuicao_id: string
          numero_item: number
          produto_id?: string | null
          quantidade?: number
          unidade?: string | null
          valor_total?: number
          valor_unitario?: number
        }
        Update: {
          cfop?: string | null
          codigo?: string | null
          created_at?: string
          descricao?: string
          id?: string
          ncm?: string | null
          nfe_distribuicao_id?: string
          numero_item?: number
          produto_id?: string | null
          quantidade?: number
          unidade?: string | null
          valor_total?: number
          valor_unitario?: number
        }
        Relationships: [
          {
            foreignKeyName: "nfe_distribuicao_itens_nfe_distribuicao_id_fkey"
            columns: ["nfe_distribuicao_id"]
            isOneToOne: false
            referencedRelation: "nfe_distribuicao"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "nfe_distribuicao_itens_nfe_distribuicao_id_fkey"
            columns: ["nfe_distribuicao_id"]
            isOneToOne: false
            referencedRelation: "v_nfe_portal"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "nfe_distribuicao_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "produtos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "nfe_distribuicao_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_estoque_posicao"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "nfe_distribuicao_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "nfe_distribuicao_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque_critico"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "nfe_distribuicao_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque_giro"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "nfe_distribuicao_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque_posicao"
            referencedColumns: ["produto_id"]
          },
        ]
      }
      nfe_emissao_pendente: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          max_tentativas: number
          nota_fiscal_id: string
          payload: Json
          protocolo: string | null
          proxima_tentativa: string
          status: string
          tentativas: number
          ultimo_erro: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          max_tentativas?: number
          nota_fiscal_id: string
          payload: Json
          protocolo?: string | null
          proxima_tentativa?: string
          status?: string
          tentativas?: number
          ultimo_erro?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          max_tentativas?: number
          nota_fiscal_id?: string
          payload?: Json
          protocolo?: string | null
          proxima_tentativa?: string
          status?: string
          tentativas?: number
          ultimo_erro?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "nfe_emissao_pendente_nota_fiscal_id_fkey"
            columns: ["nota_fiscal_id"]
            isOneToOne: false
            referencedRelation: "notas_fiscais"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "nfe_emissao_pendente_nota_fiscal_id_fkey"
            columns: ["nota_fiscal_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_comercial"
            referencedColumns: ["nf_id"]
          },
          {
            foreignKeyName: "nfe_emissao_pendente_nota_fiscal_id_fkey"
            columns: ["nota_fiscal_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_fiscal"
            referencedColumns: ["nf_id"]
          },
        ]
      }
      nfse_retencoes: {
        Row: {
          aliquota: number | null
          base_calculo: number
          beneficiario_identificador: string | null
          beneficiario_tipo: string | null
          created_at: string
          documento_complementar: Json
          empresa_id: string
          id: string
          municipio_codigo: string | null
          nota_fiscal_id: string
          origem: string
          reduz_valor_fornecedor: boolean
          responsavel_recolhimento: string
          retido: boolean
          status: string
          tributo: string
          updated_at: string
          valor: number
          vencimento: string | null
        }
        Insert: {
          aliquota?: number | null
          base_calculo?: number
          beneficiario_identificador?: string | null
          beneficiario_tipo?: string | null
          created_at?: string
          documento_complementar?: Json
          empresa_id?: string
          id?: string
          municipio_codigo?: string | null
          nota_fiscal_id: string
          origem?: string
          reduz_valor_fornecedor?: boolean
          responsavel_recolhimento?: string
          retido?: boolean
          status?: string
          tributo: string
          updated_at?: string
          valor?: number
          vencimento?: string | null
        }
        Update: {
          aliquota?: number | null
          base_calculo?: number
          beneficiario_identificador?: string | null
          beneficiario_tipo?: string | null
          created_at?: string
          documento_complementar?: Json
          empresa_id?: string
          id?: string
          municipio_codigo?: string | null
          nota_fiscal_id?: string
          origem?: string
          reduz_valor_fornecedor?: boolean
          responsavel_recolhimento?: string
          retido?: boolean
          status?: string
          tributo?: string
          updated_at?: string
          valor?: number
          vencimento?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "nfse_retencoes_nota_fiscal_id_fkey"
            columns: ["nota_fiscal_id"]
            isOneToOne: false
            referencedRelation: "notas_fiscais"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "nfse_retencoes_nota_fiscal_id_fkey"
            columns: ["nota_fiscal_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_comercial"
            referencedColumns: ["nf_id"]
          },
          {
            foreignKeyName: "nfse_retencoes_nota_fiscal_id_fkey"
            columns: ["nota_fiscal_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_fiscal"
            referencedColumns: ["nf_id"]
          },
        ]
      }
      nota_fiscal_anexos: {
        Row: {
          caminho_storage: string | null
          created_at: string
          id: string
          nome_arquivo: string | null
          nota_fiscal_id: string
          tamanho: number | null
          tipo_arquivo: string
        }
        Insert: {
          caminho_storage?: string | null
          created_at?: string
          id?: string
          nome_arquivo?: string | null
          nota_fiscal_id: string
          tamanho?: number | null
          tipo_arquivo: string
        }
        Update: {
          caminho_storage?: string | null
          created_at?: string
          id?: string
          nome_arquivo?: string | null
          nota_fiscal_id?: string
          tamanho?: number | null
          tipo_arquivo?: string
        }
        Relationships: [
          {
            foreignKeyName: "nota_fiscal_anexos_nota_fiscal_id_fkey"
            columns: ["nota_fiscal_id"]
            isOneToOne: false
            referencedRelation: "notas_fiscais"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "nota_fiscal_anexos_nota_fiscal_id_fkey"
            columns: ["nota_fiscal_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_comercial"
            referencedColumns: ["nf_id"]
          },
          {
            foreignKeyName: "nota_fiscal_anexos_nota_fiscal_id_fkey"
            columns: ["nota_fiscal_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_fiscal"
            referencedColumns: ["nf_id"]
          },
        ]
      }
      nota_fiscal_eventos: {
        Row: {
          data_evento: string
          descricao: string | null
          id: string
          nota_fiscal_id: string
          payload_resumido: Json | null
          status_anterior: string | null
          status_novo: string | null
          tipo_evento: string
          usuario_id: string | null
        }
        Insert: {
          data_evento?: string
          descricao?: string | null
          id?: string
          nota_fiscal_id: string
          payload_resumido?: Json | null
          status_anterior?: string | null
          status_novo?: string | null
          tipo_evento: string
          usuario_id?: string | null
        }
        Update: {
          data_evento?: string
          descricao?: string | null
          id?: string
          nota_fiscal_id?: string
          payload_resumido?: Json | null
          status_anterior?: string | null
          status_novo?: string | null
          tipo_evento?: string
          usuario_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "nota_fiscal_eventos_nota_fiscal_id_fkey"
            columns: ["nota_fiscal_id"]
            isOneToOne: false
            referencedRelation: "notas_fiscais"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "nota_fiscal_eventos_nota_fiscal_id_fkey"
            columns: ["nota_fiscal_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_comercial"
            referencedColumns: ["nf_id"]
          },
          {
            foreignKeyName: "nota_fiscal_eventos_nota_fiscal_id_fkey"
            columns: ["nota_fiscal_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_fiscal"
            referencedColumns: ["nf_id"]
          },
        ]
      }
      notas_fiscais: {
        Row: {
          ambiente_emissao: string | null
          ativo: boolean
          caminho_pdf: string | null
          caminho_xml: string | null
          cartao_fatura_id: string | null
          cartao_id: string | null
          chave_acesso: string | null
          cliente_id: string | null
          cofins_valor: number | null
          condicao_pagamento: string | null
          confirmada_em: string | null
          conta_contabil_id: string | null
          created_at: string
          cte_cfop: string | null
          cte_chave_nfe_ref: string[] | null
          cte_dados_extras: Json | null
          cte_destinatario_doc: string | null
          cte_destinatario_razao_social: string | null
          cte_destinatario_uf: string | null
          cte_expedidor_doc: string | null
          cte_expedidor_razao_social: string | null
          cte_icms_aliquota: number | null
          cte_icms_base: number | null
          cte_icms_cst: string | null
          cte_icms_valor: number | null
          cte_modal: string | null
          cte_municipio_fim: string | null
          cte_municipio_fim_cod: string | null
          cte_municipio_fim_uf: string | null
          cte_municipio_inicio: string | null
          cte_municipio_inicio_cod: string | null
          cte_municipio_inicio_uf: string | null
          cte_natureza_operacao: string | null
          cte_produto_predominante: string | null
          cte_quantidade: number | null
          cte_recebedor_doc: string | null
          cte_recebedor_razao_social: string | null
          cte_remetente_doc: string | null
          cte_remetente_razao_social: string | null
          cte_remetente_uf: string | null
          cte_tipo: string | null
          cte_tomador_outros_doc: string | null
          cte_tomador_outros_razao_social: string | null
          cte_tomador_tipo: number | null
          cte_unidade_medida: string | null
          cte_valor_prestacao: number | null
          cte_valor_receber: number | null
          data_emissao: string | null
          data_saida: string | null
          data_saida_entrada: string | null
          data_vencimento: string | null
          desconto_valor: number | null
          empresa_id: string
          enviado_email: boolean | null
          especie_volumes: string | null
          finalidade_nfe: string | null
          forma_pagamento: string | null
          fornecedor_id: string | null
          frete_modalidade: string | null
          frete_valor: number | null
          gera_financeiro: boolean | null
          hora_saida: string | null
          icms_st_valor: number | null
          icms_valor: number | null
          id: string
          indicador_presenca: string | null
          intermediador_cnpj: string | null
          intermediador_identificador: string | null
          intervalo_parcelas_dias: number
          ipi_valor: number | null
          marca_volumes: string | null
          modelo_documento: string | null
          motivo_rejeicao: string | null
          movimenta_estoque: boolean | null
          natureza_operacao: string | null
          nf_referenciada_chave: string | null
          nf_referenciada_id: string | null
          nfse_aliquota_iss: number | null
          nfse_codigo_servico_lc116: string | null
          nfse_dados_extras: Json
          nfse_data_competencia: string | null
          nfse_descricao_servico: string | null
          nfse_ibscbs_dados: Json
          nfse_incentivador_cultural: boolean | null
          nfse_iss_retido: boolean | null
          nfse_layout_origem: string | null
          nfse_municipio_prestacao: string | null
          nfse_municipio_prestacao_cod: string | null
          nfse_natureza_operacao: number | null
          nfse_nbs: string | null
          nfse_numero_rps: string | null
          nfse_optante_simples: boolean | null
          nfse_provedor_origem: string | null
          nfse_serie_rps: string | null
          nfse_valor_base_calculo_iss: number | null
          nfse_valor_deducoes: number | null
          nfse_valor_iss: number | null
          nfse_valor_iss_calculado: number | null
          nfse_valor_iss_informado: number | null
          nfse_valor_servicos: number | null
          nfse_versao_layout: string | null
          numeracao_volumes: string | null
          numero: string | null
          numero_parcelas: number
          observacoes: string | null
          ordem_venda_id: string | null
          origem: string | null
          outras_despesas: number | null
          parcelas: Json | null
          pdf_gerado: boolean | null
          pedido_compra_id: string | null
          peso_bruto: number | null
          peso_liquido: number | null
          pis_valor: number | null
          protocolo_autorizacao: string | null
          quantidade_volumes: number | null
          recibo: string | null
          recorrencia_id: string | null
          referencias_pedido: string[] | null
          serie: string | null
          status: string | null
          status_sefaz: string | null
          tipo: string | null
          tipo_documento: string
          tipo_operacao: string | null
          transportadora_id: string | null
          updated_at: string
          usuario_criacao_id: string | null
          usuario_ultima_modificacao_id: string | null
          valor_produtos: number | null
          valor_seguro: number | null
          valor_total: number | null
          veiculo_placa: string | null
          veiculo_uf: string | null
          via_intermediador: boolean | null
          xml_gerado: boolean | null
        }
        Insert: {
          ambiente_emissao?: string | null
          ativo?: boolean
          caminho_pdf?: string | null
          caminho_xml?: string | null
          cartao_fatura_id?: string | null
          cartao_id?: string | null
          chave_acesso?: string | null
          cliente_id?: string | null
          cofins_valor?: number | null
          condicao_pagamento?: string | null
          confirmada_em?: string | null
          conta_contabil_id?: string | null
          created_at?: string
          cte_cfop?: string | null
          cte_chave_nfe_ref?: string[] | null
          cte_dados_extras?: Json | null
          cte_destinatario_doc?: string | null
          cte_destinatario_razao_social?: string | null
          cte_destinatario_uf?: string | null
          cte_expedidor_doc?: string | null
          cte_expedidor_razao_social?: string | null
          cte_icms_aliquota?: number | null
          cte_icms_base?: number | null
          cte_icms_cst?: string | null
          cte_icms_valor?: number | null
          cte_modal?: string | null
          cte_municipio_fim?: string | null
          cte_municipio_fim_cod?: string | null
          cte_municipio_fim_uf?: string | null
          cte_municipio_inicio?: string | null
          cte_municipio_inicio_cod?: string | null
          cte_municipio_inicio_uf?: string | null
          cte_natureza_operacao?: string | null
          cte_produto_predominante?: string | null
          cte_quantidade?: number | null
          cte_recebedor_doc?: string | null
          cte_recebedor_razao_social?: string | null
          cte_remetente_doc?: string | null
          cte_remetente_razao_social?: string | null
          cte_remetente_uf?: string | null
          cte_tipo?: string | null
          cte_tomador_outros_doc?: string | null
          cte_tomador_outros_razao_social?: string | null
          cte_tomador_tipo?: number | null
          cte_unidade_medida?: string | null
          cte_valor_prestacao?: number | null
          cte_valor_receber?: number | null
          data_emissao?: string | null
          data_saida?: string | null
          data_saida_entrada?: string | null
          data_vencimento?: string | null
          desconto_valor?: number | null
          empresa_id?: string
          enviado_email?: boolean | null
          especie_volumes?: string | null
          finalidade_nfe?: string | null
          forma_pagamento?: string | null
          fornecedor_id?: string | null
          frete_modalidade?: string | null
          frete_valor?: number | null
          gera_financeiro?: boolean | null
          hora_saida?: string | null
          icms_st_valor?: number | null
          icms_valor?: number | null
          id?: string
          indicador_presenca?: string | null
          intermediador_cnpj?: string | null
          intermediador_identificador?: string | null
          intervalo_parcelas_dias?: number
          ipi_valor?: number | null
          marca_volumes?: string | null
          modelo_documento?: string | null
          motivo_rejeicao?: string | null
          movimenta_estoque?: boolean | null
          natureza_operacao?: string | null
          nf_referenciada_chave?: string | null
          nf_referenciada_id?: string | null
          nfse_aliquota_iss?: number | null
          nfse_codigo_servico_lc116?: string | null
          nfse_dados_extras?: Json
          nfse_data_competencia?: string | null
          nfse_descricao_servico?: string | null
          nfse_ibscbs_dados?: Json
          nfse_incentivador_cultural?: boolean | null
          nfse_iss_retido?: boolean | null
          nfse_layout_origem?: string | null
          nfse_municipio_prestacao?: string | null
          nfse_municipio_prestacao_cod?: string | null
          nfse_natureza_operacao?: number | null
          nfse_nbs?: string | null
          nfse_numero_rps?: string | null
          nfse_optante_simples?: boolean | null
          nfse_provedor_origem?: string | null
          nfse_serie_rps?: string | null
          nfse_valor_base_calculo_iss?: number | null
          nfse_valor_deducoes?: number | null
          nfse_valor_iss?: number | null
          nfse_valor_iss_calculado?: number | null
          nfse_valor_iss_informado?: number | null
          nfse_valor_servicos?: number | null
          nfse_versao_layout?: string | null
          numeracao_volumes?: string | null
          numero?: string | null
          numero_parcelas?: number
          observacoes?: string | null
          ordem_venda_id?: string | null
          origem?: string | null
          outras_despesas?: number | null
          parcelas?: Json | null
          pdf_gerado?: boolean | null
          pedido_compra_id?: string | null
          peso_bruto?: number | null
          peso_liquido?: number | null
          pis_valor?: number | null
          protocolo_autorizacao?: string | null
          quantidade_volumes?: number | null
          recibo?: string | null
          recorrencia_id?: string | null
          referencias_pedido?: string[] | null
          serie?: string | null
          status?: string | null
          status_sefaz?: string | null
          tipo?: string | null
          tipo_documento?: string
          tipo_operacao?: string | null
          transportadora_id?: string | null
          updated_at?: string
          usuario_criacao_id?: string | null
          usuario_ultima_modificacao_id?: string | null
          valor_produtos?: number | null
          valor_seguro?: number | null
          valor_total?: number | null
          veiculo_placa?: string | null
          veiculo_uf?: string | null
          via_intermediador?: boolean | null
          xml_gerado?: boolean | null
        }
        Update: {
          ambiente_emissao?: string | null
          ativo?: boolean
          caminho_pdf?: string | null
          caminho_xml?: string | null
          cartao_fatura_id?: string | null
          cartao_id?: string | null
          chave_acesso?: string | null
          cliente_id?: string | null
          cofins_valor?: number | null
          condicao_pagamento?: string | null
          confirmada_em?: string | null
          conta_contabil_id?: string | null
          created_at?: string
          cte_cfop?: string | null
          cte_chave_nfe_ref?: string[] | null
          cte_dados_extras?: Json | null
          cte_destinatario_doc?: string | null
          cte_destinatario_razao_social?: string | null
          cte_destinatario_uf?: string | null
          cte_expedidor_doc?: string | null
          cte_expedidor_razao_social?: string | null
          cte_icms_aliquota?: number | null
          cte_icms_base?: number | null
          cte_icms_cst?: string | null
          cte_icms_valor?: number | null
          cte_modal?: string | null
          cte_municipio_fim?: string | null
          cte_municipio_fim_cod?: string | null
          cte_municipio_fim_uf?: string | null
          cte_municipio_inicio?: string | null
          cte_municipio_inicio_cod?: string | null
          cte_municipio_inicio_uf?: string | null
          cte_natureza_operacao?: string | null
          cte_produto_predominante?: string | null
          cte_quantidade?: number | null
          cte_recebedor_doc?: string | null
          cte_recebedor_razao_social?: string | null
          cte_remetente_doc?: string | null
          cte_remetente_razao_social?: string | null
          cte_remetente_uf?: string | null
          cte_tipo?: string | null
          cte_tomador_outros_doc?: string | null
          cte_tomador_outros_razao_social?: string | null
          cte_tomador_tipo?: number | null
          cte_unidade_medida?: string | null
          cte_valor_prestacao?: number | null
          cte_valor_receber?: number | null
          data_emissao?: string | null
          data_saida?: string | null
          data_saida_entrada?: string | null
          data_vencimento?: string | null
          desconto_valor?: number | null
          empresa_id?: string
          enviado_email?: boolean | null
          especie_volumes?: string | null
          finalidade_nfe?: string | null
          forma_pagamento?: string | null
          fornecedor_id?: string | null
          frete_modalidade?: string | null
          frete_valor?: number | null
          gera_financeiro?: boolean | null
          hora_saida?: string | null
          icms_st_valor?: number | null
          icms_valor?: number | null
          id?: string
          indicador_presenca?: string | null
          intermediador_cnpj?: string | null
          intermediador_identificador?: string | null
          intervalo_parcelas_dias?: number
          ipi_valor?: number | null
          marca_volumes?: string | null
          modelo_documento?: string | null
          motivo_rejeicao?: string | null
          movimenta_estoque?: boolean | null
          natureza_operacao?: string | null
          nf_referenciada_chave?: string | null
          nf_referenciada_id?: string | null
          nfse_aliquota_iss?: number | null
          nfse_codigo_servico_lc116?: string | null
          nfse_dados_extras?: Json
          nfse_data_competencia?: string | null
          nfse_descricao_servico?: string | null
          nfse_ibscbs_dados?: Json
          nfse_incentivador_cultural?: boolean | null
          nfse_iss_retido?: boolean | null
          nfse_layout_origem?: string | null
          nfse_municipio_prestacao?: string | null
          nfse_municipio_prestacao_cod?: string | null
          nfse_natureza_operacao?: number | null
          nfse_nbs?: string | null
          nfse_numero_rps?: string | null
          nfse_optante_simples?: boolean | null
          nfse_provedor_origem?: string | null
          nfse_serie_rps?: string | null
          nfse_valor_base_calculo_iss?: number | null
          nfse_valor_deducoes?: number | null
          nfse_valor_iss?: number | null
          nfse_valor_iss_calculado?: number | null
          nfse_valor_iss_informado?: number | null
          nfse_valor_servicos?: number | null
          nfse_versao_layout?: string | null
          numeracao_volumes?: string | null
          numero?: string | null
          numero_parcelas?: number
          observacoes?: string | null
          ordem_venda_id?: string | null
          origem?: string | null
          outras_despesas?: number | null
          parcelas?: Json | null
          pdf_gerado?: boolean | null
          pedido_compra_id?: string | null
          peso_bruto?: number | null
          peso_liquido?: number | null
          pis_valor?: number | null
          protocolo_autorizacao?: string | null
          quantidade_volumes?: number | null
          recibo?: string | null
          recorrencia_id?: string | null
          referencias_pedido?: string[] | null
          serie?: string | null
          status?: string | null
          status_sefaz?: string | null
          tipo?: string | null
          tipo_documento?: string
          tipo_operacao?: string | null
          transportadora_id?: string | null
          updated_at?: string
          usuario_criacao_id?: string | null
          usuario_ultima_modificacao_id?: string | null
          valor_produtos?: number | null
          valor_seguro?: number | null
          valor_total?: number | null
          veiculo_placa?: string | null
          veiculo_uf?: string | null
          via_intermediador?: boolean | null
          xml_gerado?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "notas_fiscais_cartao_fatura_id_fkey"
            columns: ["cartao_fatura_id"]
            isOneToOne: false
            referencedRelation: "cartao_faturas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notas_fiscais_cartao_id_fkey"
            columns: ["cartao_id"]
            isOneToOne: false
            referencedRelation: "cartoes_credito"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notas_fiscais_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notas_fiscais_conta_contabil_id_fkey"
            columns: ["conta_contabil_id"]
            isOneToOne: false
            referencedRelation: "contas_contabeis"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notas_fiscais_fornecedor_id_fkey"
            columns: ["fornecedor_id"]
            isOneToOne: false
            referencedRelation: "fornecedores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notas_fiscais_nf_referenciada_id_fkey"
            columns: ["nf_referenciada_id"]
            isOneToOne: false
            referencedRelation: "notas_fiscais"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notas_fiscais_nf_referenciada_id_fkey"
            columns: ["nf_referenciada_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_comercial"
            referencedColumns: ["nf_id"]
          },
          {
            foreignKeyName: "notas_fiscais_nf_referenciada_id_fkey"
            columns: ["nf_referenciada_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_fiscal"
            referencedColumns: ["nf_id"]
          },
          {
            foreignKeyName: "notas_fiscais_ordem_venda_id_fkey"
            columns: ["ordem_venda_id"]
            isOneToOne: false
            referencedRelation: "ordens_venda"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notas_fiscais_ordem_venda_id_fkey"
            columns: ["ordem_venda_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_comercial"
            referencedColumns: ["pedido_id"]
          },
          {
            foreignKeyName: "notas_fiscais_ordem_venda_id_fkey"
            columns: ["ordem_venda_id"]
            isOneToOne: false
            referencedRelation: "vw_entregas_consolidadas"
            referencedColumns: ["ordem_venda_id"]
          },
          {
            foreignKeyName: "notas_fiscais_pedido_compra_id_fkey"
            columns: ["pedido_compra_id"]
            isOneToOne: false
            referencedRelation: "pedidos_compra"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notas_fiscais_pedido_compra_id_fkey"
            columns: ["pedido_compra_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_compras"
            referencedColumns: ["pedido_id"]
          },
          {
            foreignKeyName: "notas_fiscais_pedido_compra_id_fkey"
            columns: ["pedido_compra_id"]
            isOneToOne: false
            referencedRelation: "vw_recebimentos_consolidado"
            referencedColumns: ["pedido_compra_id"]
          },
          {
            foreignKeyName: "notas_fiscais_recorrencia_id_fkey"
            columns: ["recorrencia_id"]
            isOneToOne: false
            referencedRelation: "financeiro_recorrencias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notas_fiscais_transportadora_id_fkey"
            columns: ["transportadora_id"]
            isOneToOne: false
            referencedRelation: "transportadoras"
            referencedColumns: ["id"]
          },
        ]
      }
      notas_fiscais_itens: {
        Row: {
          aliquota_iss: number | null
          base_cofins: number | null
          base_ipi: number | null
          base_pis: number | null
          base_st: number | null
          categoria: string
          cest: string | null
          cfop: string | null
          codigo_produto: string | null
          codigo_produto_origem: string | null
          codigo_servico_lc116: string | null
          cofins_aliquota: number | null
          cofins_valor: number | null
          created_at: string
          csosn: string | null
          cst: string | null
          cst_cofins: string | null
          cst_ipi: string | null
          cst_pis: string | null
          custo_historico_unitario: number | null
          desconto: number | null
          descricao: string | null
          descricao_produto_origem: string | null
          frete_rateado: number | null
          icms_aliquota: number | null
          icms_base: number | null
          icms_valor: number | null
          id: string
          ipi_aliquota: number | null
          ipi_valor: number | null
          match_status: string | null
          ncm: string | null
          nota_fiscal_id: string
          observacoes: string | null
          origem_mercadoria: string | null
          origem_migracao: string | null
          outras_despesas_rateadas: number | null
          pis_aliquota: number | null
          pis_valor: number | null
          produto_id: string | null
          produto_identificador_legacy_id: string | null
          quantidade: number | null
          quantidade_origem: number | null
          seguro_rateado: number | null
          unidade: string | null
          unidade_origem: string | null
          unidade_tributavel: string | null
          valor_iss: number | null
          valor_st: number | null
          valor_total: number | null
          valor_total_origem: number | null
          valor_unitario: number | null
          valor_unitario_origem: number | null
        }
        Insert: {
          aliquota_iss?: number | null
          base_cofins?: number | null
          base_ipi?: number | null
          base_pis?: number | null
          base_st?: number | null
          categoria?: string
          cest?: string | null
          cfop?: string | null
          codigo_produto?: string | null
          codigo_produto_origem?: string | null
          codigo_servico_lc116?: string | null
          cofins_aliquota?: number | null
          cofins_valor?: number | null
          created_at?: string
          csosn?: string | null
          cst?: string | null
          cst_cofins?: string | null
          cst_ipi?: string | null
          cst_pis?: string | null
          custo_historico_unitario?: number | null
          desconto?: number | null
          descricao?: string | null
          descricao_produto_origem?: string | null
          frete_rateado?: number | null
          icms_aliquota?: number | null
          icms_base?: number | null
          icms_valor?: number | null
          id?: string
          ipi_aliquota?: number | null
          ipi_valor?: number | null
          match_status?: string | null
          ncm?: string | null
          nota_fiscal_id: string
          observacoes?: string | null
          origem_mercadoria?: string | null
          origem_migracao?: string | null
          outras_despesas_rateadas?: number | null
          pis_aliquota?: number | null
          pis_valor?: number | null
          produto_id?: string | null
          produto_identificador_legacy_id?: string | null
          quantidade?: number | null
          quantidade_origem?: number | null
          seguro_rateado?: number | null
          unidade?: string | null
          unidade_origem?: string | null
          unidade_tributavel?: string | null
          valor_iss?: number | null
          valor_st?: number | null
          valor_total?: number | null
          valor_total_origem?: number | null
          valor_unitario?: number | null
          valor_unitario_origem?: number | null
        }
        Update: {
          aliquota_iss?: number | null
          base_cofins?: number | null
          base_ipi?: number | null
          base_pis?: number | null
          base_st?: number | null
          categoria?: string
          cest?: string | null
          cfop?: string | null
          codigo_produto?: string | null
          codigo_produto_origem?: string | null
          codigo_servico_lc116?: string | null
          cofins_aliquota?: number | null
          cofins_valor?: number | null
          created_at?: string
          csosn?: string | null
          cst?: string | null
          cst_cofins?: string | null
          cst_ipi?: string | null
          cst_pis?: string | null
          custo_historico_unitario?: number | null
          desconto?: number | null
          descricao?: string | null
          descricao_produto_origem?: string | null
          frete_rateado?: number | null
          icms_aliquota?: number | null
          icms_base?: number | null
          icms_valor?: number | null
          id?: string
          ipi_aliquota?: number | null
          ipi_valor?: number | null
          match_status?: string | null
          ncm?: string | null
          nota_fiscal_id?: string
          observacoes?: string | null
          origem_mercadoria?: string | null
          origem_migracao?: string | null
          outras_despesas_rateadas?: number | null
          pis_aliquota?: number | null
          pis_valor?: number | null
          produto_id?: string | null
          produto_identificador_legacy_id?: string | null
          quantidade?: number | null
          quantidade_origem?: number | null
          seguro_rateado?: number | null
          unidade?: string | null
          unidade_origem?: string | null
          unidade_tributavel?: string | null
          valor_iss?: number | null
          valor_st?: number | null
          valor_total?: number | null
          valor_total_origem?: number | null
          valor_unitario?: number | null
          valor_unitario_origem?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "notas_fiscais_itens_nota_fiscal_id_fkey"
            columns: ["nota_fiscal_id"]
            isOneToOne: false
            referencedRelation: "notas_fiscais"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notas_fiscais_itens_nota_fiscal_id_fkey"
            columns: ["nota_fiscal_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_comercial"
            referencedColumns: ["nf_id"]
          },
          {
            foreignKeyName: "notas_fiscais_itens_nota_fiscal_id_fkey"
            columns: ["nota_fiscal_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_fiscal"
            referencedColumns: ["nf_id"]
          },
          {
            foreignKeyName: "notas_fiscais_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "produtos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notas_fiscais_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_estoque_posicao"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "notas_fiscais_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "notas_fiscais_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque_critico"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "notas_fiscais_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque_giro"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "notas_fiscais_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque_posicao"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "notas_fiscais_itens_produto_identificador_legacy_id_fkey"
            columns: ["produto_identificador_legacy_id"]
            isOneToOne: false
            referencedRelation: "produto_identificadores_legacy"
            referencedColumns: ["id"]
          },
        ]
      }
      orcamento_drafts: {
        Row: {
          created_at: string
          draft_key: string
          id: string
          payload: Json
          updated_at: string
          usuario_id: string
        }
        Insert: {
          created_at?: string
          draft_key: string
          id?: string
          payload: Json
          updated_at?: string
          usuario_id: string
        }
        Update: {
          created_at?: string
          draft_key?: string
          id?: string
          payload?: Json
          updated_at?: string
          usuario_id?: string
        }
        Relationships: []
      }
      orcamento_nf_vinculo_itens: {
        Row: {
          id: string
          nota_fiscal_item_id: string
          orcamento_item_id: string
          quantidade: number
          vinculo_id: string
        }
        Insert: {
          id?: string
          nota_fiscal_item_id: string
          orcamento_item_id: string
          quantidade: number
          vinculo_id: string
        }
        Update: {
          id?: string
          nota_fiscal_item_id?: string
          orcamento_item_id?: string
          quantidade?: number
          vinculo_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "orcamento_nf_vinculo_itens_nota_fiscal_item_id_fkey"
            columns: ["nota_fiscal_item_id"]
            isOneToOne: false
            referencedRelation: "notas_fiscais_itens"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orcamento_nf_vinculo_itens_orcamento_item_id_fkey"
            columns: ["orcamento_item_id"]
            isOneToOne: false
            referencedRelation: "orcamentos_itens"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orcamento_nf_vinculo_itens_orcamento_item_id_fkey"
            columns: ["orcamento_item_id"]
            isOneToOne: false
            referencedRelation: "orcamentos_itens_public_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orcamento_nf_vinculo_itens_orcamento_item_id_fkey"
            columns: ["orcamento_item_id"]
            isOneToOne: false
            referencedRelation: "vw_orcamento_itens_saldo"
            referencedColumns: ["orcamento_item_id"]
          },
          {
            foreignKeyName: "orcamento_nf_vinculo_itens_vinculo_id_fkey"
            columns: ["vinculo_id"]
            isOneToOne: false
            referencedRelation: "orcamento_nf_vinculos"
            referencedColumns: ["id"]
          },
        ]
      }
      orcamento_nf_vinculos: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          nota_fiscal_id: string
          orcamento_id: string
          origem: string
          referencia: string | null
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          nota_fiscal_id: string
          orcamento_id: string
          origem: string
          referencia?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          nota_fiscal_id?: string
          orcamento_id?: string
          origem?: string
          referencia?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "orcamento_nf_vinculos_nota_fiscal_id_fkey"
            columns: ["nota_fiscal_id"]
            isOneToOne: false
            referencedRelation: "notas_fiscais"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orcamento_nf_vinculos_nota_fiscal_id_fkey"
            columns: ["nota_fiscal_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_comercial"
            referencedColumns: ["nf_id"]
          },
          {
            foreignKeyName: "orcamento_nf_vinculos_nota_fiscal_id_fkey"
            columns: ["nota_fiscal_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_fiscal"
            referencedColumns: ["nf_id"]
          },
          {
            foreignKeyName: "orcamento_nf_vinculos_orcamento_id_fkey"
            columns: ["orcamento_id"]
            isOneToOne: false
            referencedRelation: "orcamentos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orcamento_nf_vinculos_orcamento_id_fkey"
            columns: ["orcamento_id"]
            isOneToOne: false
            referencedRelation: "orcamentos_public_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orcamento_nf_vinculos_orcamento_id_fkey"
            columns: ["orcamento_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_comercial"
            referencedColumns: ["orcamento_id"]
          },
        ]
      }
      orcamentos: {
        Row: {
          altura_cm: number | null
          ativo: boolean
          canal: string
          cliente_id: string | null
          cliente_resposta_comentario: string | null
          cliente_resposta_em: string | null
          cliente_snapshot: Json | null
          comprimento_cm: number | null
          created_at: string
          data_orcamento: string | null
          data_pedido_cliente: string | null
          desconto: number | null
          empresa_id: string
          faturamento_status: string | null
          frete_simulacao_id: string | null
          frete_tipo: string | null
          frete_valor: number | null
          id: string
          imposto_ipi: number | null
          imposto_st: number | null
          largura_cm: number | null
          modalidade: string | null
          numero: string
          numero_base: string | null
          observacoes: string | null
          observacoes_internas: string | null
          orcamento_pai_id: string | null
          origem: string
          origem_frete: string | null
          outras_despesas: number | null
          pagamento: string | null
          pedido_anexo_path: string | null
          pedido_cliente: string | null
          pedido_registrado_em: string | null
          pedido_registrado_por: string | null
          peso_total: number | null
          prazo_entrega: string | null
          prazo_entrega_dias: number | null
          prazo_pagamento: string | null
          previsao_despacho: string | null
          public_token: string | null
          quantidade_total: number | null
          revisao: number | null
          servico_frete: string | null
          status: string | null
          transportadora_id: string | null
          ultimo_envio_email: string | null
          updated_at: string
          validade: string | null
          valor_total: number | null
          vendedor_id: string | null
          volumes: number | null
        }
        Insert: {
          altura_cm?: number | null
          ativo?: boolean
          canal?: string
          cliente_id?: string | null
          cliente_resposta_comentario?: string | null
          cliente_resposta_em?: string | null
          cliente_snapshot?: Json | null
          comprimento_cm?: number | null
          created_at?: string
          data_orcamento?: string | null
          data_pedido_cliente?: string | null
          desconto?: number | null
          empresa_id?: string
          faturamento_status?: string | null
          frete_simulacao_id?: string | null
          frete_tipo?: string | null
          frete_valor?: number | null
          id?: string
          imposto_ipi?: number | null
          imposto_st?: number | null
          largura_cm?: number | null
          modalidade?: string | null
          numero: string
          numero_base?: string | null
          observacoes?: string | null
          observacoes_internas?: string | null
          orcamento_pai_id?: string | null
          origem?: string
          origem_frete?: string | null
          outras_despesas?: number | null
          pagamento?: string | null
          pedido_anexo_path?: string | null
          pedido_cliente?: string | null
          pedido_registrado_em?: string | null
          pedido_registrado_por?: string | null
          peso_total?: number | null
          prazo_entrega?: string | null
          prazo_entrega_dias?: number | null
          prazo_pagamento?: string | null
          previsao_despacho?: string | null
          public_token?: string | null
          quantidade_total?: number | null
          revisao?: number | null
          servico_frete?: string | null
          status?: string | null
          transportadora_id?: string | null
          ultimo_envio_email?: string | null
          updated_at?: string
          validade?: string | null
          valor_total?: number | null
          vendedor_id?: string | null
          volumes?: number | null
        }
        Update: {
          altura_cm?: number | null
          ativo?: boolean
          canal?: string
          cliente_id?: string | null
          cliente_resposta_comentario?: string | null
          cliente_resposta_em?: string | null
          cliente_snapshot?: Json | null
          comprimento_cm?: number | null
          created_at?: string
          data_orcamento?: string | null
          data_pedido_cliente?: string | null
          desconto?: number | null
          empresa_id?: string
          faturamento_status?: string | null
          frete_simulacao_id?: string | null
          frete_tipo?: string | null
          frete_valor?: number | null
          id?: string
          imposto_ipi?: number | null
          imposto_st?: number | null
          largura_cm?: number | null
          modalidade?: string | null
          numero?: string
          numero_base?: string | null
          observacoes?: string | null
          observacoes_internas?: string | null
          orcamento_pai_id?: string | null
          origem?: string
          origem_frete?: string | null
          outras_despesas?: number | null
          pagamento?: string | null
          pedido_anexo_path?: string | null
          pedido_cliente?: string | null
          pedido_registrado_em?: string | null
          pedido_registrado_por?: string | null
          peso_total?: number | null
          prazo_entrega?: string | null
          prazo_entrega_dias?: number | null
          prazo_pagamento?: string | null
          previsao_despacho?: string | null
          public_token?: string | null
          quantidade_total?: number | null
          revisao?: number | null
          servico_frete?: string | null
          status?: string | null
          transportadora_id?: string | null
          ultimo_envio_email?: string | null
          updated_at?: string
          validade?: string | null
          valor_total?: number | null
          vendedor_id?: string | null
          volumes?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "orcamentos_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orcamentos_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orcamentos_frete_simulacao_id_fkey"
            columns: ["frete_simulacao_id"]
            isOneToOne: false
            referencedRelation: "frete_simulacoes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orcamentos_orcamento_pai_id_fkey"
            columns: ["orcamento_pai_id"]
            isOneToOne: false
            referencedRelation: "orcamentos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orcamentos_orcamento_pai_id_fkey"
            columns: ["orcamento_pai_id"]
            isOneToOne: false
            referencedRelation: "orcamentos_public_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orcamentos_orcamento_pai_id_fkey"
            columns: ["orcamento_pai_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_comercial"
            referencedColumns: ["orcamento_id"]
          },
          {
            foreignKeyName: "orcamentos_transportadora_id_fkey"
            columns: ["transportadora_id"]
            isOneToOne: false
            referencedRelation: "transportadoras"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orcamentos_vendedor_id_fkey"
            columns: ["vendedor_id"]
            isOneToOne: false
            referencedRelation: "funcionarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orcamentos_vendedor_id_fkey"
            columns: ["vendedor_id"]
            isOneToOne: false
            referencedRelation: "funcionarios_basico"
            referencedColumns: ["id"]
          },
        ]
      }
      orcamentos_itens: {
        Row: {
          codigo_snapshot: string | null
          created_at: string
          custo_unitario: number | null
          desconto_percentual: number
          descricao_snapshot: string | null
          id: string
          orcamento_id: string
          peso_total: number | null
          peso_unitario: number | null
          produto_id: string | null
          quantidade: number | null
          unidade: string | null
          valor_total: number | null
          valor_unitario: number | null
          variacao: string | null
        }
        Insert: {
          codigo_snapshot?: string | null
          created_at?: string
          custo_unitario?: number | null
          desconto_percentual?: number
          descricao_snapshot?: string | null
          id?: string
          orcamento_id: string
          peso_total?: number | null
          peso_unitario?: number | null
          produto_id?: string | null
          quantidade?: number | null
          unidade?: string | null
          valor_total?: number | null
          valor_unitario?: number | null
          variacao?: string | null
        }
        Update: {
          codigo_snapshot?: string | null
          created_at?: string
          custo_unitario?: number | null
          desconto_percentual?: number
          descricao_snapshot?: string | null
          id?: string
          orcamento_id?: string
          peso_total?: number | null
          peso_unitario?: number | null
          produto_id?: string | null
          quantidade?: number | null
          unidade?: string | null
          valor_total?: number | null
          valor_unitario?: number | null
          variacao?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "orcamentos_itens_orcamento_id_fkey"
            columns: ["orcamento_id"]
            isOneToOne: false
            referencedRelation: "orcamentos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orcamentos_itens_orcamento_id_fkey"
            columns: ["orcamento_id"]
            isOneToOne: false
            referencedRelation: "orcamentos_public_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orcamentos_itens_orcamento_id_fkey"
            columns: ["orcamento_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_comercial"
            referencedColumns: ["orcamento_id"]
          },
          {
            foreignKeyName: "orcamentos_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "produtos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orcamentos_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_estoque_posicao"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "orcamentos_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "orcamentos_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque_critico"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "orcamentos_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque_giro"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "orcamentos_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque_posicao"
            referencedColumns: ["produto_id"]
          },
        ]
      }
      ordens_venda: {
        Row: {
          ativo: boolean
          cliente_id: string | null
          cotacao_id: string | null
          created_at: string
          data_aprovacao: string | null
          data_emissao: string | null
          data_po_cliente: string | null
          data_prometida_despacho: string | null
          empresa_id: string
          frete_simulacao_id: string | null
          frete_tipo: string | null
          frete_valor: number | null
          id: string
          modalidade: string | null
          numero: string
          observacoes: string | null
          origem_frete: string | null
          pedido_cliente_ref: string | null
          peso_total: number | null
          po_number: string | null
          prazo_despacho_dias: number | null
          prazo_entrega_dias: number | null
          servico_frete: string | null
          status: string | null
          status_faturamento: string | null
          transportadora_id: string | null
          updated_at: string
          valor_total: number | null
          vendedor_id: string | null
          volumes: number | null
        }
        Insert: {
          ativo?: boolean
          cliente_id?: string | null
          cotacao_id?: string | null
          created_at?: string
          data_aprovacao?: string | null
          data_emissao?: string | null
          data_po_cliente?: string | null
          data_prometida_despacho?: string | null
          empresa_id?: string
          frete_simulacao_id?: string | null
          frete_tipo?: string | null
          frete_valor?: number | null
          id?: string
          modalidade?: string | null
          numero: string
          observacoes?: string | null
          origem_frete?: string | null
          pedido_cliente_ref?: string | null
          peso_total?: number | null
          po_number?: string | null
          prazo_despacho_dias?: number | null
          prazo_entrega_dias?: number | null
          servico_frete?: string | null
          status?: string | null
          status_faturamento?: string | null
          transportadora_id?: string | null
          updated_at?: string
          valor_total?: number | null
          vendedor_id?: string | null
          volumes?: number | null
        }
        Update: {
          ativo?: boolean
          cliente_id?: string | null
          cotacao_id?: string | null
          created_at?: string
          data_aprovacao?: string | null
          data_emissao?: string | null
          data_po_cliente?: string | null
          data_prometida_despacho?: string | null
          empresa_id?: string
          frete_simulacao_id?: string | null
          frete_tipo?: string | null
          frete_valor?: number | null
          id?: string
          modalidade?: string | null
          numero?: string
          observacoes?: string | null
          origem_frete?: string | null
          pedido_cliente_ref?: string | null
          peso_total?: number | null
          po_number?: string | null
          prazo_despacho_dias?: number | null
          prazo_entrega_dias?: number | null
          servico_frete?: string | null
          status?: string | null
          status_faturamento?: string | null
          transportadora_id?: string | null
          updated_at?: string
          valor_total?: number | null
          vendedor_id?: string | null
          volumes?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "ordens_venda_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ordens_venda_cotacao_id_fkey"
            columns: ["cotacao_id"]
            isOneToOne: false
            referencedRelation: "orcamentos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ordens_venda_cotacao_id_fkey"
            columns: ["cotacao_id"]
            isOneToOne: false
            referencedRelation: "orcamentos_public_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ordens_venda_cotacao_id_fkey"
            columns: ["cotacao_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_comercial"
            referencedColumns: ["orcamento_id"]
          },
          {
            foreignKeyName: "ordens_venda_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ordens_venda_frete_simulacao_id_fkey"
            columns: ["frete_simulacao_id"]
            isOneToOne: false
            referencedRelation: "frete_simulacoes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ordens_venda_transportadora_id_fkey"
            columns: ["transportadora_id"]
            isOneToOne: false
            referencedRelation: "transportadoras"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ordens_venda_vendedor_id_fkey"
            columns: ["vendedor_id"]
            isOneToOne: false
            referencedRelation: "funcionarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ordens_venda_vendedor_id_fkey"
            columns: ["vendedor_id"]
            isOneToOne: false
            referencedRelation: "funcionarios_basico"
            referencedColumns: ["id"]
          },
        ]
      }
      ordens_venda_itens: {
        Row: {
          codigo_snapshot: string | null
          created_at: string
          descricao_snapshot: string | null
          id: string
          ordem_venda_id: string
          peso_total: number | null
          peso_unitario: number | null
          produto_id: string | null
          quantidade: number | null
          quantidade_faturada: number | null
          unidade: string | null
          valor_total: number | null
          valor_unitario: number | null
          variacao: string | null
        }
        Insert: {
          codigo_snapshot?: string | null
          created_at?: string
          descricao_snapshot?: string | null
          id?: string
          ordem_venda_id: string
          peso_total?: number | null
          peso_unitario?: number | null
          produto_id?: string | null
          quantidade?: number | null
          quantidade_faturada?: number | null
          unidade?: string | null
          valor_total?: number | null
          valor_unitario?: number | null
          variacao?: string | null
        }
        Update: {
          codigo_snapshot?: string | null
          created_at?: string
          descricao_snapshot?: string | null
          id?: string
          ordem_venda_id?: string
          peso_total?: number | null
          peso_unitario?: number | null
          produto_id?: string | null
          quantidade?: number | null
          quantidade_faturada?: number | null
          unidade?: string | null
          valor_total?: number | null
          valor_unitario?: number | null
          variacao?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ordens_venda_itens_ordem_venda_id_fkey"
            columns: ["ordem_venda_id"]
            isOneToOne: false
            referencedRelation: "ordens_venda"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ordens_venda_itens_ordem_venda_id_fkey"
            columns: ["ordem_venda_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_comercial"
            referencedColumns: ["pedido_id"]
          },
          {
            foreignKeyName: "ordens_venda_itens_ordem_venda_id_fkey"
            columns: ["ordem_venda_id"]
            isOneToOne: false
            referencedRelation: "vw_entregas_consolidadas"
            referencedColumns: ["ordem_venda_id"]
          },
          {
            foreignKeyName: "ordens_venda_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "produtos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ordens_venda_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_estoque_posicao"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "ordens_venda_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "ordens_venda_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque_critico"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "ordens_venda_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque_giro"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "ordens_venda_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque_posicao"
            referencedColumns: ["produto_id"]
          },
        ]
      }
      pedidos_compra: {
        Row: {
          aprovado_em: string | null
          aprovado_por: string | null
          ativo: boolean
          condicao_pagamento: string | null
          condicoes_pagamento: string | null
          cotacao_compra_id: string | null
          created_at: string
          data_entrega_prevista: string | null
          data_entrega_real: string | null
          data_pedido: string | null
          empresa_id: string
          fornecedor_id: string | null
          frete_valor: number | null
          id: string
          motivo_rejeicao: string | null
          numero: string | null
          observacoes: string | null
          requer_aprovacao: boolean
          status: string | null
          updated_at: string
          valor_total: number | null
        }
        Insert: {
          aprovado_em?: string | null
          aprovado_por?: string | null
          ativo?: boolean
          condicao_pagamento?: string | null
          condicoes_pagamento?: string | null
          cotacao_compra_id?: string | null
          created_at?: string
          data_entrega_prevista?: string | null
          data_entrega_real?: string | null
          data_pedido?: string | null
          empresa_id?: string
          fornecedor_id?: string | null
          frete_valor?: number | null
          id?: string
          motivo_rejeicao?: string | null
          numero?: string | null
          observacoes?: string | null
          requer_aprovacao?: boolean
          status?: string | null
          updated_at?: string
          valor_total?: number | null
        }
        Update: {
          aprovado_em?: string | null
          aprovado_por?: string | null
          ativo?: boolean
          condicao_pagamento?: string | null
          condicoes_pagamento?: string | null
          cotacao_compra_id?: string | null
          created_at?: string
          data_entrega_prevista?: string | null
          data_entrega_real?: string | null
          data_pedido?: string | null
          empresa_id?: string
          fornecedor_id?: string | null
          frete_valor?: number | null
          id?: string
          motivo_rejeicao?: string | null
          numero?: string | null
          observacoes?: string | null
          requer_aprovacao?: boolean
          status?: string | null
          updated_at?: string
          valor_total?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "pedidos_compra_cotacao_compra_id_fkey"
            columns: ["cotacao_compra_id"]
            isOneToOne: false
            referencedRelation: "cotacoes_compra"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pedidos_compra_cotacao_compra_id_fkey"
            columns: ["cotacao_compra_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_compras"
            referencedColumns: ["cotacao_id"]
          },
          {
            foreignKeyName: "pedidos_compra_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pedidos_compra_fornecedor_id_fkey"
            columns: ["fornecedor_id"]
            isOneToOne: false
            referencedRelation: "fornecedores"
            referencedColumns: ["id"]
          },
        ]
      }
      pedidos_compra_itens: {
        Row: {
          created_at: string
          id: string
          pedido_compra_id: string
          preco_unitario: number | null
          produto_id: string | null
          proposta_selecionada_id: string | null
          quantidade: number | null
          quantidade_recebida: number
          subtotal: number | null
        }
        Insert: {
          created_at?: string
          id?: string
          pedido_compra_id: string
          preco_unitario?: number | null
          produto_id?: string | null
          proposta_selecionada_id?: string | null
          quantidade?: number | null
          quantidade_recebida?: number
          subtotal?: number | null
        }
        Update: {
          created_at?: string
          id?: string
          pedido_compra_id?: string
          preco_unitario?: number | null
          produto_id?: string | null
          proposta_selecionada_id?: string | null
          quantidade?: number | null
          quantidade_recebida?: number
          subtotal?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "pedidos_compra_itens_pedido_compra_id_fkey"
            columns: ["pedido_compra_id"]
            isOneToOne: false
            referencedRelation: "pedidos_compra"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pedidos_compra_itens_pedido_compra_id_fkey"
            columns: ["pedido_compra_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_compras"
            referencedColumns: ["pedido_id"]
          },
          {
            foreignKeyName: "pedidos_compra_itens_pedido_compra_id_fkey"
            columns: ["pedido_compra_id"]
            isOneToOne: false
            referencedRelation: "vw_recebimentos_consolidado"
            referencedColumns: ["pedido_compra_id"]
          },
          {
            foreignKeyName: "pedidos_compra_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "produtos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pedidos_compra_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_estoque_posicao"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "pedidos_compra_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "pedidos_compra_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque_critico"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "pedidos_compra_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque_giro"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "pedidos_compra_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque_posicao"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "pedidos_compra_itens_proposta_selecionada_id_fkey"
            columns: ["proposta_selecionada_id"]
            isOneToOne: false
            referencedRelation: "cotacoes_compra_propostas"
            referencedColumns: ["id"]
          },
        ]
      }
      permission_audit: {
        Row: {
          alteracao: Json | null
          created_at: string
          entidade: string | null
          entidade_id: string | null
          id: string
          ip_address: string | null
          motivo: string | null
          role_padrao: string | null
          target_user_id: string | null
          tipo_acao: string
          user_agent: string | null
          user_id: string | null
        }
        Insert: {
          alteracao?: Json | null
          created_at?: string
          entidade?: string | null
          entidade_id?: string | null
          id?: string
          ip_address?: string | null
          motivo?: string | null
          role_padrao?: string | null
          target_user_id?: string | null
          tipo_acao?: string
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          alteracao?: Json | null
          created_at?: string
          entidade?: string | null
          entidade_id?: string | null
          id?: string
          ip_address?: string | null
          motivo?: string | null
          role_padrao?: string | null
          target_user_id?: string | null
          tipo_acao?: string
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      precos_especiais: {
        Row: {
          ativo: boolean
          cliente_id: string | null
          created_at: string
          data_fim: string | null
          data_inicio: string | null
          empresa_id: string
          id: string
          observacoes: string | null
          preco_especial: number
          produto_id: string | null
        }
        Insert: {
          ativo?: boolean
          cliente_id?: string | null
          created_at?: string
          data_fim?: string | null
          data_inicio?: string | null
          empresa_id?: string
          id?: string
          observacoes?: string | null
          preco_especial: number
          produto_id?: string | null
        }
        Update: {
          ativo?: boolean
          cliente_id?: string | null
          created_at?: string
          data_fim?: string | null
          data_inicio?: string | null
          empresa_id?: string
          id?: string
          observacoes?: string | null
          preco_especial?: number
          produto_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "precos_especiais_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "precos_especiais_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "precos_especiais_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "produtos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "precos_especiais_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_estoque_posicao"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "precos_especiais_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "precos_especiais_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque_critico"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "precos_especiais_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque_giro"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "precos_especiais_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque_posicao"
            referencedColumns: ["produto_id"]
          },
        ]
      }
      produto_composicoes: {
        Row: {
          created_at: string
          id: string
          ordem: number | null
          produto_filho_id: string
          produto_pai_id: string
          quantidade: number
        }
        Insert: {
          created_at?: string
          id?: string
          ordem?: number | null
          produto_filho_id: string
          produto_pai_id: string
          quantidade?: number
        }
        Update: {
          created_at?: string
          id?: string
          ordem?: number | null
          produto_filho_id?: string
          produto_pai_id?: string
          quantidade?: number
        }
        Relationships: [
          {
            foreignKeyName: "produto_composicoes_produto_filho_id_fkey"
            columns: ["produto_filho_id"]
            isOneToOne: false
            referencedRelation: "produtos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "produto_composicoes_produto_filho_id_fkey"
            columns: ["produto_filho_id"]
            isOneToOne: false
            referencedRelation: "vw_estoque_posicao"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "produto_composicoes_produto_filho_id_fkey"
            columns: ["produto_filho_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "produto_composicoes_produto_filho_id_fkey"
            columns: ["produto_filho_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque_critico"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "produto_composicoes_produto_filho_id_fkey"
            columns: ["produto_filho_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque_giro"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "produto_composicoes_produto_filho_id_fkey"
            columns: ["produto_filho_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque_posicao"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "produto_composicoes_produto_pai_id_fkey"
            columns: ["produto_pai_id"]
            isOneToOne: false
            referencedRelation: "produtos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "produto_composicoes_produto_pai_id_fkey"
            columns: ["produto_pai_id"]
            isOneToOne: false
            referencedRelation: "vw_estoque_posicao"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "produto_composicoes_produto_pai_id_fkey"
            columns: ["produto_pai_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "produto_composicoes_produto_pai_id_fkey"
            columns: ["produto_pai_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque_critico"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "produto_composicoes_produto_pai_id_fkey"
            columns: ["produto_pai_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque_giro"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "produto_composicoes_produto_pai_id_fkey"
            columns: ["produto_pai_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque_posicao"
            referencedColumns: ["produto_id"]
          },
        ]
      }
      produto_identificadores_legacy: {
        Row: {
          ativo: boolean
          codigo_legacy: string | null
          confianca_match: number
          criado_em: string
          descricao_legacy: string | null
          descricao_normalizada: string | null
          id: string
          match_tipo: string
          observacao: string | null
          origem: string
          produto_id: string
          unidade_legacy: string | null
        }
        Insert: {
          ativo?: boolean
          codigo_legacy?: string | null
          confianca_match?: number
          criado_em?: string
          descricao_legacy?: string | null
          descricao_normalizada?: string | null
          id?: string
          match_tipo: string
          observacao?: string | null
          origem: string
          produto_id: string
          unidade_legacy?: string | null
        }
        Update: {
          ativo?: boolean
          codigo_legacy?: string | null
          confianca_match?: number
          criado_em?: string
          descricao_legacy?: string | null
          descricao_normalizada?: string | null
          id?: string
          match_tipo?: string
          observacao?: string | null
          origem?: string
          produto_id?: string
          unidade_legacy?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "produto_identificadores_legacy_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "produtos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "produto_identificadores_legacy_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_estoque_posicao"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "produto_identificadores_legacy_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "produto_identificadores_legacy_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque_critico"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "produto_identificadores_legacy_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque_giro"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "produto_identificadores_legacy_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque_posicao"
            referencedColumns: ["produto_id"]
          },
        ]
      }
      produto_migracao_backup: {
        Row: {
          criado_em: string
          id: string
          produto_id: string
          snapshot: Json
        }
        Insert: {
          criado_em?: string
          id?: string
          produto_id: string
          snapshot: Json
        }
        Update: {
          criado_em?: string
          id?: string
          produto_id?: string
          snapshot?: Json
        }
        Relationships: []
      }
      produto_migracao_log: {
        Row: {
          acao: string | null
          data_execucao: string
          erro: string | null
          id: number
          produto_id_destino: string | null
          produto_id_origem: string | null
          qtd_registros: number | null
          sku_destino: string | null
          sku_origem: string | null
          status: string | null
          tabela_afetada: string | null
        }
        Insert: {
          acao?: string | null
          data_execucao?: string
          erro?: string | null
          id?: number
          produto_id_destino?: string | null
          produto_id_origem?: string | null
          qtd_registros?: number | null
          sku_destino?: string | null
          sku_origem?: string | null
          status?: string | null
          tabela_afetada?: string | null
        }
        Update: {
          acao?: string | null
          data_execucao?: string
          erro?: string | null
          id?: number
          produto_id_destino?: string | null
          produto_id_origem?: string | null
          qtd_registros?: number | null
          sku_destino?: string | null
          sku_origem?: string | null
          status?: string | null
          tabela_afetada?: string | null
        }
        Relationships: []
      }
      produto_migracao_mapa: {
        Row: {
          criado_em: string
          id: string
          motivo: string | null
          produto_id_destino: string | null
          produto_id_origem: string | null
          sku_destino: string | null
          sku_origem: string | null
          status: string
        }
        Insert: {
          criado_em?: string
          id?: string
          motivo?: string | null
          produto_id_destino?: string | null
          produto_id_origem?: string | null
          sku_destino?: string | null
          sku_origem?: string | null
          status?: string
        }
        Update: {
          criado_em?: string
          id?: string
          motivo?: string | null
          produto_id_destino?: string | null
          produto_id_origem?: string | null
          sku_destino?: string | null
          sku_origem?: string | null
          status?: string
        }
        Relationships: []
      }
      produtos: {
        Row: {
          aliquota_iss: number | null
          ativo: boolean
          cest: string | null
          cfop_padrao: string | null
          codigo_interno: string
          codigo_interno_legado: string | null
          codigo_legado: string | null
          codigo_servico_lc116: string | null
          codigo_tributacao_municipio: string | null
          created_at: string
          cst: string | null
          deleted_at: string | null
          deleted_by: string | null
          descontinuado_em: string | null
          descricao: string | null
          eh_composto: boolean
          empresa_id: string
          estoque_atual: number | null
          estoque_ideal: number | null
          estoque_minimo: number | null
          estoque_reservado: number | null
          grupo_id: string | null
          gtin: string | null
          id: string
          motivo_inativacao: string | null
          ncm: string | null
          nome: string
          origem: string
          origem_mercadoria: string | null
          peso: number | null
          peso_bruto: number | null
          peso_liquido: number | null
          ponto_reposicao: number | null
          preco_custo: number | null
          preco_venda: number | null
          retencao_iss: boolean | null
          sku: string | null
          tipo_item: string
          tipo_tributacao_iss: number | null
          unidade_medida: string | null
          unidade_tributavel: string | null
          updated_at: string
          variacoes: string[] | null
          variacoes_text: string | null
        }
        Insert: {
          aliquota_iss?: number | null
          ativo?: boolean
          cest?: string | null
          cfop_padrao?: string | null
          codigo_interno?: string
          codigo_interno_legado?: string | null
          codigo_legado?: string | null
          codigo_servico_lc116?: string | null
          codigo_tributacao_municipio?: string | null
          created_at?: string
          cst?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          descontinuado_em?: string | null
          descricao?: string | null
          eh_composto?: boolean
          empresa_id?: string
          estoque_atual?: number | null
          estoque_ideal?: number | null
          estoque_minimo?: number | null
          estoque_reservado?: number | null
          grupo_id?: string | null
          gtin?: string | null
          id?: string
          motivo_inativacao?: string | null
          ncm?: string | null
          nome: string
          origem?: string
          origem_mercadoria?: string | null
          peso?: number | null
          peso_bruto?: number | null
          peso_liquido?: number | null
          ponto_reposicao?: number | null
          preco_custo?: number | null
          preco_venda?: number | null
          retencao_iss?: boolean | null
          sku?: string | null
          tipo_item?: string
          tipo_tributacao_iss?: number | null
          unidade_medida?: string | null
          unidade_tributavel?: string | null
          updated_at?: string
          variacoes?: string[] | null
          variacoes_text?: string | null
        }
        Update: {
          aliquota_iss?: number | null
          ativo?: boolean
          cest?: string | null
          cfop_padrao?: string | null
          codigo_interno?: string
          codigo_interno_legado?: string | null
          codigo_legado?: string | null
          codigo_servico_lc116?: string | null
          codigo_tributacao_municipio?: string | null
          created_at?: string
          cst?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          descontinuado_em?: string | null
          descricao?: string | null
          eh_composto?: boolean
          empresa_id?: string
          estoque_atual?: number | null
          estoque_ideal?: number | null
          estoque_minimo?: number | null
          estoque_reservado?: number | null
          grupo_id?: string | null
          gtin?: string | null
          id?: string
          motivo_inativacao?: string | null
          ncm?: string | null
          nome?: string
          origem?: string
          origem_mercadoria?: string | null
          peso?: number | null
          peso_bruto?: number | null
          peso_liquido?: number | null
          ponto_reposicao?: number | null
          preco_custo?: number | null
          preco_venda?: number | null
          retencao_iss?: boolean | null
          sku?: string | null
          tipo_item?: string
          tipo_tributacao_iss?: number | null
          unidade_medida?: string | null
          unidade_tributavel?: string | null
          updated_at?: string
          variacoes?: string[] | null
          variacoes_text?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "produtos_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "produtos_grupo_id_fkey"
            columns: ["grupo_id"]
            isOneToOne: false
            referencedRelation: "grupos_produto"
            referencedColumns: ["id"]
          },
        ]
      }
      produtos_fornecedores: {
        Row: {
          created_at: string
          descricao_fornecedor: string | null
          eh_principal: boolean | null
          fator_conversao: number
          fornecedor_id: string
          id: string
          lead_time_dias: number | null
          preco_compra: number | null
          produto_id: string
          referencia_fornecedor: string | null
          unidade_fornecedor: string | null
          url_produto_fornecedor: string | null
        }
        Insert: {
          created_at?: string
          descricao_fornecedor?: string | null
          eh_principal?: boolean | null
          fator_conversao?: number
          fornecedor_id: string
          id?: string
          lead_time_dias?: number | null
          preco_compra?: number | null
          produto_id: string
          referencia_fornecedor?: string | null
          unidade_fornecedor?: string | null
          url_produto_fornecedor?: string | null
        }
        Update: {
          created_at?: string
          descricao_fornecedor?: string | null
          eh_principal?: boolean | null
          fator_conversao?: number
          fornecedor_id?: string
          id?: string
          lead_time_dias?: number | null
          preco_compra?: number | null
          produto_id?: string
          referencia_fornecedor?: string | null
          unidade_fornecedor?: string | null
          url_produto_fornecedor?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "produtos_fornecedores_fornecedor_id_fkey"
            columns: ["fornecedor_id"]
            isOneToOne: false
            referencedRelation: "fornecedores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "produtos_fornecedores_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "produtos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "produtos_fornecedores_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_estoque_posicao"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "produtos_fornecedores_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "produtos_fornecedores_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque_critico"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "produtos_fornecedores_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque_giro"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "produtos_fornecedores_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque_posicao"
            referencedColumns: ["produto_id"]
          },
        ]
      }
      profiles: {
        Row: {
          ativo: boolean
          avatar_url: string | null
          cargo: string | null
          created_at: string
          email: string | null
          id: string
          nome: string | null
          status: string
          updated_at: string
        }
        Insert: {
          ativo?: boolean
          avatar_url?: string | null
          cargo?: string | null
          created_at?: string
          email?: string | null
          id: string
          nome?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          avatar_url?: string | null
          cargo?: string | null
          created_at?: string
          email?: string | null
          id?: string
          nome?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      recebimentos_compra: {
        Row: {
          compra_id: string | null
          created_at: string
          data_recebimento: string
          empresa_id: string
          id: string
          motivo_divergencia: string | null
          nota_fiscal_id: string | null
          numero: string | null
          observacoes: string | null
          pedido_compra_id: string
          responsavel_id: string | null
          status_logistico: string
          tem_divergencia: boolean
          updated_at: string
          usuario_id: string | null
        }
        Insert: {
          compra_id?: string | null
          created_at?: string
          data_recebimento?: string
          empresa_id?: string
          id?: string
          motivo_divergencia?: string | null
          nota_fiscal_id?: string | null
          numero?: string | null
          observacoes?: string | null
          pedido_compra_id: string
          responsavel_id?: string | null
          status_logistico?: string
          tem_divergencia?: boolean
          updated_at?: string
          usuario_id?: string | null
        }
        Update: {
          compra_id?: string | null
          created_at?: string
          data_recebimento?: string
          empresa_id?: string
          id?: string
          motivo_divergencia?: string | null
          nota_fiscal_id?: string | null
          numero?: string | null
          observacoes?: string | null
          pedido_compra_id?: string
          responsavel_id?: string | null
          status_logistico?: string
          tem_divergencia?: boolean
          updated_at?: string
          usuario_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "recebimentos_compra_compra_id_fkey"
            columns: ["compra_id"]
            isOneToOne: false
            referencedRelation: "compras"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recebimentos_compra_compra_id_fkey"
            columns: ["compra_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_compras"
            referencedColumns: ["compra_id"]
          },
          {
            foreignKeyName: "recebimentos_compra_nota_fiscal_id_fkey"
            columns: ["nota_fiscal_id"]
            isOneToOne: false
            referencedRelation: "notas_fiscais"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recebimentos_compra_nota_fiscal_id_fkey"
            columns: ["nota_fiscal_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_comercial"
            referencedColumns: ["nf_id"]
          },
          {
            foreignKeyName: "recebimentos_compra_nota_fiscal_id_fkey"
            columns: ["nota_fiscal_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_fiscal"
            referencedColumns: ["nf_id"]
          },
          {
            foreignKeyName: "recebimentos_compra_pedido_compra_id_fkey"
            columns: ["pedido_compra_id"]
            isOneToOne: false
            referencedRelation: "pedidos_compra"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recebimentos_compra_pedido_compra_id_fkey"
            columns: ["pedido_compra_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_compras"
            referencedColumns: ["pedido_id"]
          },
          {
            foreignKeyName: "recebimentos_compra_pedido_compra_id_fkey"
            columns: ["pedido_compra_id"]
            isOneToOne: false
            referencedRelation: "vw_recebimentos_consolidado"
            referencedColumns: ["pedido_compra_id"]
          },
        ]
      }
      recebimentos_compra_itens: {
        Row: {
          created_at: string
          empresa_id: string
          id: string
          motivo_divergencia: string | null
          pedido_compra_item_id: string
          produto_id: string | null
          quantidade_pedida_snapshot: number
          quantidade_recebida: number
          recebimento_id: string
          tem_divergencia: boolean
        }
        Insert: {
          created_at?: string
          empresa_id: string
          id?: string
          motivo_divergencia?: string | null
          pedido_compra_item_id: string
          produto_id?: string | null
          quantidade_pedida_snapshot?: number
          quantidade_recebida?: number
          recebimento_id: string
          tem_divergencia?: boolean
        }
        Update: {
          created_at?: string
          empresa_id?: string
          id?: string
          motivo_divergencia?: string | null
          pedido_compra_item_id?: string
          produto_id?: string | null
          quantidade_pedida_snapshot?: number
          quantidade_recebida?: number
          recebimento_id?: string
          tem_divergencia?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "recebimentos_compra_itens_pedido_compra_item_id_fkey"
            columns: ["pedido_compra_item_id"]
            isOneToOne: false
            referencedRelation: "pedidos_compra_itens"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recebimentos_compra_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "produtos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recebimentos_compra_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_estoque_posicao"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "recebimentos_compra_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "recebimentos_compra_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque_critico"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "recebimentos_compra_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque_giro"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "recebimentos_compra_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque_posicao"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "recebimentos_compra_itens_recebimento_id_fkey"
            columns: ["recebimento_id"]
            isOneToOne: false
            referencedRelation: "recebimentos_compra"
            referencedColumns: ["id"]
          },
        ]
      }
      relatorios_favoritos: {
        Row: {
          criado_em: string
          id: string
          nome: string
          params: string
          updated_at: string
          user_id: string
        }
        Insert: {
          criado_em?: string
          id?: string
          nome: string
          params: string
          updated_at?: string
          user_id: string
        }
        Update: {
          criado_em?: string
          id?: string
          nome?: string
          params?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      remessa_etiquetas: {
        Row: {
          codigo_objeto: string | null
          created_at: string
          created_by: string | null
          empresa_id: string
          erro_mensagem: string | null
          id: string
          id_correios: string | null
          id_recibo_pdf: string | null
          payload_request: Json | null
          payload_response: Json | null
          pdf_path: string | null
          remessa_id: string
          status: string
          updated_at: string
        }
        Insert: {
          codigo_objeto?: string | null
          created_at?: string
          created_by?: string | null
          empresa_id?: string
          erro_mensagem?: string | null
          id?: string
          id_correios?: string | null
          id_recibo_pdf?: string | null
          payload_request?: Json | null
          payload_response?: Json | null
          pdf_path?: string | null
          remessa_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          codigo_objeto?: string | null
          created_at?: string
          created_by?: string | null
          empresa_id?: string
          erro_mensagem?: string | null
          id?: string
          id_correios?: string | null
          id_recibo_pdf?: string | null
          payload_request?: Json | null
          payload_response?: Json | null
          pdf_path?: string | null
          remessa_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "remessa_etiquetas_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "remessa_etiquetas_remessa_id_fkey"
            columns: ["remessa_id"]
            isOneToOne: false
            referencedRelation: "remessas"
            referencedColumns: ["id"]
          },
        ]
      }
      remessa_eventos: {
        Row: {
          created_at: string
          data_hora: string
          descricao: string
          empresa_id: string
          id: string
          local: string | null
          remessa_id: string
        }
        Insert: {
          created_at?: string
          data_hora?: string
          descricao: string
          empresa_id: string
          id?: string
          local?: string | null
          remessa_id: string
        }
        Update: {
          created_at?: string
          data_hora?: string
          descricao?: string
          empresa_id?: string
          id?: string
          local?: string | null
          remessa_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "remessa_eventos_remessa_id_fkey"
            columns: ["remessa_id"]
            isOneToOne: false
            referencedRelation: "remessas"
            referencedColumns: ["id"]
          },
        ]
      }
      remessa_itens: {
        Row: {
          created_at: string
          id: string
          observacoes: string | null
          ordem_venda_item_id: string | null
          peso_unitario: number | null
          produto_id: string
          quantidade: number
          remessa_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          observacoes?: string | null
          ordem_venda_item_id?: string | null
          peso_unitario?: number | null
          produto_id: string
          quantidade: number
          remessa_id: string
        }
        Update: {
          created_at?: string
          id?: string
          observacoes?: string | null
          ordem_venda_item_id?: string | null
          peso_unitario?: number | null
          produto_id?: string
          quantidade?: number
          remessa_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "remessa_itens_ordem_venda_item_id_fkey"
            columns: ["ordem_venda_item_id"]
            isOneToOne: false
            referencedRelation: "ordens_venda_itens"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "remessa_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "produtos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "remessa_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_estoque_posicao"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "remessa_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "remessa_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque_critico"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "remessa_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque_giro"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "remessa_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque_posicao"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "remessa_itens_remessa_id_fkey"
            columns: ["remessa_id"]
            isOneToOne: false
            referencedRelation: "remessas"
            referencedColumns: ["id"]
          },
        ]
      }
      remessas: {
        Row: {
          ativo: boolean
          cliente_id: string | null
          codigo_rastreio: string | null
          created_at: string
          data_entrega_real: string | null
          data_expedicao: string | null
          data_postagem: string | null
          empresa_id: string
          frete_simulacao_id: string | null
          id: string
          motivo_cancelamento: string | null
          nota_fiscal_id: string | null
          observacoes: string | null
          ordem_venda_id: string | null
          pedido_compra_id: string | null
          peso: number | null
          previsao_entrega: string | null
          servico: string | null
          status_transporte: string | null
          tipo_remessa: string | null
          transportadora_id: string | null
          updated_at: string
          valor_frete: number | null
          volumes: number | null
        }
        Insert: {
          ativo?: boolean
          cliente_id?: string | null
          codigo_rastreio?: string | null
          created_at?: string
          data_entrega_real?: string | null
          data_expedicao?: string | null
          data_postagem?: string | null
          empresa_id?: string
          frete_simulacao_id?: string | null
          id?: string
          motivo_cancelamento?: string | null
          nota_fiscal_id?: string | null
          observacoes?: string | null
          ordem_venda_id?: string | null
          pedido_compra_id?: string | null
          peso?: number | null
          previsao_entrega?: string | null
          servico?: string | null
          status_transporte?: string | null
          tipo_remessa?: string | null
          transportadora_id?: string | null
          updated_at?: string
          valor_frete?: number | null
          volumes?: number | null
        }
        Update: {
          ativo?: boolean
          cliente_id?: string | null
          codigo_rastreio?: string | null
          created_at?: string
          data_entrega_real?: string | null
          data_expedicao?: string | null
          data_postagem?: string | null
          empresa_id?: string
          frete_simulacao_id?: string | null
          id?: string
          motivo_cancelamento?: string | null
          nota_fiscal_id?: string | null
          observacoes?: string | null
          ordem_venda_id?: string | null
          pedido_compra_id?: string | null
          peso?: number | null
          previsao_entrega?: string | null
          servico?: string | null
          status_transporte?: string | null
          tipo_remessa?: string | null
          transportadora_id?: string | null
          updated_at?: string
          valor_frete?: number | null
          volumes?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "remessas_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "remessas_frete_simulacao_id_fkey"
            columns: ["frete_simulacao_id"]
            isOneToOne: false
            referencedRelation: "frete_simulacoes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "remessas_nota_fiscal_id_fkey"
            columns: ["nota_fiscal_id"]
            isOneToOne: false
            referencedRelation: "notas_fiscais"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "remessas_nota_fiscal_id_fkey"
            columns: ["nota_fiscal_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_comercial"
            referencedColumns: ["nf_id"]
          },
          {
            foreignKeyName: "remessas_nota_fiscal_id_fkey"
            columns: ["nota_fiscal_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_fiscal"
            referencedColumns: ["nf_id"]
          },
          {
            foreignKeyName: "remessas_ordem_venda_id_fkey"
            columns: ["ordem_venda_id"]
            isOneToOne: false
            referencedRelation: "ordens_venda"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "remessas_ordem_venda_id_fkey"
            columns: ["ordem_venda_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_comercial"
            referencedColumns: ["pedido_id"]
          },
          {
            foreignKeyName: "remessas_ordem_venda_id_fkey"
            columns: ["ordem_venda_id"]
            isOneToOne: false
            referencedRelation: "vw_entregas_consolidadas"
            referencedColumns: ["ordem_venda_id"]
          },
          {
            foreignKeyName: "remessas_pedido_compra_id_fkey"
            columns: ["pedido_compra_id"]
            isOneToOne: false
            referencedRelation: "pedidos_compra"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "remessas_pedido_compra_id_fkey"
            columns: ["pedido_compra_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_compras"
            referencedColumns: ["pedido_id"]
          },
          {
            foreignKeyName: "remessas_pedido_compra_id_fkey"
            columns: ["pedido_compra_id"]
            isOneToOne: false
            referencedRelation: "vw_recebimentos_consolidado"
            referencedColumns: ["pedido_compra_id"]
          },
          {
            foreignKeyName: "remessas_transportadora_id_fkey"
            columns: ["transportadora_id"]
            isOneToOne: false
            referencedRelation: "transportadoras"
            referencedColumns: ["id"]
          },
        ]
      }
      sefaz_consulta_log: {
        Row: {
          action: string
          cnpj: string
          created_at: string
          id: string
        }
        Insert: {
          action: string
          cnpj: string
          created_at?: string
          id?: string
        }
        Update: {
          action?: string
          cnpj?: string
          created_at?: string
          id?: string
        }
        Relationships: []
      }
      signup_notify_dedupe: {
        Row: {
          email: string
          last_sent_at: string
        }
        Insert: {
          email: string
          last_sent_at?: string
        }
        Update: {
          email?: string
          last_sent_at?: string
        }
        Relationships: []
      }
      social_alertas: {
        Row: {
          conta_id: string | null
          data_cadastro: string
          data_referencia: string | null
          descricao: string | null
          id: string
          resolvido: boolean
          severidade: string
          tipo_alerta: string
          titulo: string
        }
        Insert: {
          conta_id?: string | null
          data_cadastro?: string
          data_referencia?: string | null
          descricao?: string | null
          id?: string
          resolvido?: boolean
          severidade?: string
          tipo_alerta: string
          titulo: string
        }
        Update: {
          conta_id?: string | null
          data_cadastro?: string
          data_referencia?: string | null
          descricao?: string | null
          id?: string
          resolvido?: boolean
          severidade?: string
          tipo_alerta?: string
          titulo?: string
        }
        Relationships: [
          {
            foreignKeyName: "social_alertas_conta_id_fkey"
            columns: ["conta_id"]
            isOneToOne: false
            referencedRelation: "social_contas"
            referencedColumns: ["id"]
          },
        ]
      }
      social_contas: {
        Row: {
          access_token: string | null
          ativo: boolean
          data_cadastro: string
          empresa_id: string
          escopos: string[]
          facebook_page_id: string | null
          id: string
          identificador_externo: string | null
          meta_user_id: string | null
          nome_conta: string
          plataforma: string
          refresh_token: string | null
          status_conexao: string
          token_expira_em: string | null
          ultima_sincronizacao: string | null
          updated_at: string
          url_conta: string | null
        }
        Insert: {
          access_token?: string | null
          ativo?: boolean
          data_cadastro?: string
          empresa_id?: string
          escopos?: string[]
          facebook_page_id?: string | null
          id?: string
          identificador_externo?: string | null
          meta_user_id?: string | null
          nome_conta: string
          plataforma: string
          refresh_token?: string | null
          status_conexao?: string
          token_expira_em?: string | null
          ultima_sincronizacao?: string | null
          updated_at?: string
          url_conta?: string | null
        }
        Update: {
          access_token?: string | null
          ativo?: boolean
          data_cadastro?: string
          empresa_id?: string
          escopos?: string[]
          facebook_page_id?: string | null
          id?: string
          identificador_externo?: string | null
          meta_user_id?: string | null
          nome_conta?: string
          plataforma?: string
          refresh_token?: string | null
          status_conexao?: string
          token_expira_em?: string | null
          ultima_sincronizacao?: string | null
          updated_at?: string
          url_conta?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "social_contas_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
      social_metricas_snapshot: {
        Row: {
          alcance: number | null
          cliques_link: number
          conta_id: string
          created_at: string
          data_referencia: string
          engajamento: number | null
          engajamento_total: number
          id: string
          impressoes: number | null
          observacoes: string | null
          publicacoes: number | null
          quantidade_posts_periodo: number
          seguidores: number | null
          seguidores_novos: number
          seguidores_total: number
          seguindo: number | null
          taxa_engajamento: number
          visitas_perfil: number
        }
        Insert: {
          alcance?: number | null
          cliques_link?: number
          conta_id: string
          created_at?: string
          data_referencia: string
          engajamento?: number | null
          engajamento_total?: number
          id?: string
          impressoes?: number | null
          observacoes?: string | null
          publicacoes?: number | null
          quantidade_posts_periodo?: number
          seguidores?: number | null
          seguidores_novos?: number
          seguidores_total?: number
          seguindo?: number | null
          taxa_engajamento?: number
          visitas_perfil?: number
        }
        Update: {
          alcance?: number | null
          cliques_link?: number
          conta_id?: string
          created_at?: string
          data_referencia?: string
          engajamento?: number | null
          engajamento_total?: number
          id?: string
          impressoes?: number | null
          observacoes?: string | null
          publicacoes?: number | null
          quantidade_posts_periodo?: number
          seguidores?: number | null
          seguidores_novos?: number
          seguidores_total?: number
          seguindo?: number | null
          taxa_engajamento?: number
          visitas_perfil?: number
        }
        Relationships: [
          {
            foreignKeyName: "social_metricas_snapshot_conta_id_fkey"
            columns: ["conta_id"]
            isOneToOne: false
            referencedRelation: "social_contas"
            referencedColumns: ["id"]
          },
        ]
      }
      social_posts: {
        Row: {
          alcance: number | null
          campanha_id: string | null
          cliques: number
          comentarios: number | null
          compartilhamentos: number | null
          conta_id: string
          conteudo: string | null
          created_at: string
          curtidas: number | null
          data_publicacao: string | null
          destaque: boolean
          engajamento_total: number | null
          id: string
          id_externo_post: string | null
          impressoes: number | null
          plataforma: string | null
          salvamentos: number
          taxa_engajamento: number | null
          tipo: string | null
          tipo_post: string
          titulo_legenda: string | null
          url_post: string | null
        }
        Insert: {
          alcance?: number | null
          campanha_id?: string | null
          cliques?: number
          comentarios?: number | null
          compartilhamentos?: number | null
          conta_id: string
          conteudo?: string | null
          created_at?: string
          curtidas?: number | null
          data_publicacao?: string | null
          destaque?: boolean
          engajamento_total?: number | null
          id?: string
          id_externo_post?: string | null
          impressoes?: number | null
          plataforma?: string | null
          salvamentos?: number
          taxa_engajamento?: number | null
          tipo?: string | null
          tipo_post?: string
          titulo_legenda?: string | null
          url_post?: string | null
        }
        Update: {
          alcance?: number | null
          campanha_id?: string | null
          cliques?: number
          comentarios?: number | null
          compartilhamentos?: number | null
          conta_id?: string
          conteudo?: string | null
          created_at?: string
          curtidas?: number | null
          data_publicacao?: string | null
          destaque?: boolean
          engajamento_total?: number | null
          id?: string
          id_externo_post?: string | null
          impressoes?: number | null
          plataforma?: string | null
          salvamentos?: number
          taxa_engajamento?: number | null
          tipo?: string | null
          tipo_post?: string
          titulo_legenda?: string | null
          url_post?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "social_posts_conta_id_fkey"
            columns: ["conta_id"]
            isOneToOne: false
            referencedRelation: "social_contas"
            referencedColumns: ["id"]
          },
        ]
      }
      social_sync_jobs: {
        Row: {
          concluido_em: string | null
          conta_id: string | null
          data_cadastro: string
          erro_mensagem: string | null
          id: string
          iniciado_em: string | null
          resultado: Json | null
          status: string
        }
        Insert: {
          concluido_em?: string | null
          conta_id?: string | null
          data_cadastro?: string
          erro_mensagem?: string | null
          id?: string
          iniciado_em?: string | null
          resultado?: Json | null
          status?: string
        }
        Update: {
          concluido_em?: string | null
          conta_id?: string | null
          data_cadastro?: string
          erro_mensagem?: string | null
          id?: string
          iniciado_em?: string | null
          resultado?: Json | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "social_sync_jobs_conta_id_fkey"
            columns: ["conta_id"]
            isOneToOne: false
            referencedRelation: "social_contas"
            referencedColumns: ["id"]
          },
        ]
      }
      socios: {
        Row: {
          agencia: string | null
          ativo: boolean
          banco: string | null
          chave_pix: string | null
          conta: string | null
          cpf: string | null
          created_at: string
          created_by: string | null
          data_entrada: string | null
          data_saida: string | null
          email: string | null
          empresa_id: string
          forma_recebimento_padrao: string | null
          id: string
          nome: string
          nome_exibicao: string | null
          observacoes: string | null
          percentual_participacao_atual: number
          telefone: string | null
          tipo_conta: string | null
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          agencia?: string | null
          ativo?: boolean
          banco?: string | null
          chave_pix?: string | null
          conta?: string | null
          cpf?: string | null
          created_at?: string
          created_by?: string | null
          data_entrada?: string | null
          data_saida?: string | null
          email?: string | null
          empresa_id?: string
          forma_recebimento_padrao?: string | null
          id?: string
          nome: string
          nome_exibicao?: string | null
          observacoes?: string | null
          percentual_participacao_atual?: number
          telefone?: string | null
          tipo_conta?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          agencia?: string | null
          ativo?: boolean
          banco?: string | null
          chave_pix?: string | null
          conta?: string | null
          cpf?: string | null
          created_at?: string
          created_by?: string | null
          data_entrada?: string | null
          data_saida?: string | null
          email?: string | null
          empresa_id?: string
          forma_recebimento_padrao?: string | null
          id?: string
          nome?: string
          nome_exibicao?: string | null
          observacoes?: string | null
          percentual_participacao_atual?: number
          telefone?: string | null
          tipo_conta?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "socios_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
      socios_parametros: {
        Row: {
          base_referencia: string
          competencia: string
          created_at: string
          created_by: string | null
          id: string
          observacoes: string | null
          pro_labore_total: number
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          base_referencia?: string
          competencia: string
          created_at?: string
          created_by?: string | null
          id?: string
          observacoes?: string | null
          pro_labore_total?: number
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          base_referencia?: string
          competencia?: string
          created_at?: string
          created_by?: string | null
          id?: string
          observacoes?: string | null
          pro_labore_total?: number
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      socios_participacoes: {
        Row: {
          created_at: string
          created_by: string | null
          empresa_id: string
          id: string
          observacoes: string | null
          percentual: number
          socio_id: string
          updated_at: string
          updated_by: string | null
          vigencia_fim: string | null
          vigencia_inicio: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          empresa_id?: string
          id?: string
          observacoes?: string | null
          percentual: number
          socio_id: string
          updated_at?: string
          updated_by?: string | null
          vigencia_fim?: string | null
          vigencia_inicio: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          empresa_id?: string
          id?: string
          observacoes?: string | null
          percentual?: number
          socio_id?: string
          updated_at?: string
          updated_by?: string | null
          vigencia_fim?: string | null
          vigencia_inicio?: string
        }
        Relationships: [
          {
            foreignKeyName: "socios_participacoes_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "socios_participacoes_socio_id_fkey"
            columns: ["socio_id"]
            isOneToOne: false
            referencedRelation: "socios"
            referencedColumns: ["id"]
          },
        ]
      }
      socios_retiradas: {
        Row: {
          apuracao_id: string | null
          competencia: string
          created_at: string
          created_by: string | null
          criterio_rateio: string
          data_pagamento: string | null
          data_prevista: string | null
          financeiro_lancamento_id: string | null
          id: string
          motivo_cancelamento: string | null
          observacoes: string | null
          percentual_aplicado: number | null
          socio_id: string
          status: string
          tipo: string
          updated_at: string
          updated_by: string | null
          valor_aprovado: number | null
          valor_calculado: number
          valor_total_evento: number | null
        }
        Insert: {
          apuracao_id?: string | null
          competencia: string
          created_at?: string
          created_by?: string | null
          criterio_rateio?: string
          data_pagamento?: string | null
          data_prevista?: string | null
          financeiro_lancamento_id?: string | null
          id?: string
          motivo_cancelamento?: string | null
          observacoes?: string | null
          percentual_aplicado?: number | null
          socio_id: string
          status?: string
          tipo: string
          updated_at?: string
          updated_by?: string | null
          valor_aprovado?: number | null
          valor_calculado?: number
          valor_total_evento?: number | null
        }
        Update: {
          apuracao_id?: string | null
          competencia?: string
          created_at?: string
          created_by?: string | null
          criterio_rateio?: string
          data_pagamento?: string | null
          data_prevista?: string | null
          financeiro_lancamento_id?: string | null
          id?: string
          motivo_cancelamento?: string | null
          observacoes?: string | null
          percentual_aplicado?: number | null
          socio_id?: string
          status?: string
          tipo?: string
          updated_at?: string
          updated_by?: string | null
          valor_aprovado?: number | null
          valor_calculado?: number
          valor_total_evento?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "socios_retiradas_apuracao_id_fkey"
            columns: ["apuracao_id"]
            isOneToOne: false
            referencedRelation: "apuracoes_societarias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "socios_retiradas_financeiro_lancamento_id_fkey"
            columns: ["financeiro_lancamento_id"]
            isOneToOne: true
            referencedRelation: "financeiro_lancamentos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "socios_retiradas_financeiro_lancamento_id_fkey"
            columns: ["financeiro_lancamento_id"]
            isOneToOne: true
            referencedRelation: "vw_workbook_aging_cp"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "socios_retiradas_financeiro_lancamento_id_fkey"
            columns: ["financeiro_lancamento_id"]
            isOneToOne: true
            referencedRelation: "vw_workbook_aging_cr"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "socios_retiradas_socio_id_fkey"
            columns: ["socio_id"]
            isOneToOne: false
            referencedRelation: "socios"
            referencedColumns: ["id"]
          },
        ]
      }
      stg_cadastros: {
        Row: {
          created_at: string | null
          dados: Json
          erro: string | null
          id: string
          lote_id: string
          status: string | null
        }
        Insert: {
          created_at?: string | null
          dados: Json
          erro?: string | null
          id?: string
          lote_id: string
          status?: string | null
        }
        Update: {
          created_at?: string | null
          dados?: Json
          erro?: string | null
          id?: string
          lote_id?: string
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "stg_cadastros_lote_id_fkey"
            columns: ["lote_id"]
            isOneToOne: false
            referencedRelation: "importacao_lotes"
            referencedColumns: ["id"]
          },
        ]
      }
      stg_compras_xml: {
        Row: {
          created_at: string
          dados: Json | null
          erro: string | null
          id: string
          lote_id: string | null
          status: string | null
        }
        Insert: {
          created_at?: string
          dados?: Json | null
          erro?: string | null
          id?: string
          lote_id?: string | null
          status?: string | null
        }
        Update: {
          created_at?: string
          dados?: Json | null
          erro?: string | null
          id?: string
          lote_id?: string | null
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "stg_compras_xml_lote_id_fkey"
            columns: ["lote_id"]
            isOneToOne: false
            referencedRelation: "importacao_lotes"
            referencedColumns: ["id"]
          },
        ]
      }
      stg_estoque_inicial: {
        Row: {
          created_at: string
          dados: Json | null
          erro: string | null
          id: string
          lote_id: string | null
          status: string | null
        }
        Insert: {
          created_at?: string
          dados?: Json | null
          erro?: string | null
          id?: string
          lote_id?: string | null
          status?: string | null
        }
        Update: {
          created_at?: string
          dados?: Json | null
          erro?: string | null
          id?: string
          lote_id?: string | null
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "stg_estoque_inicial_lote_id_fkey"
            columns: ["lote_id"]
            isOneToOne: false
            referencedRelation: "importacao_lotes"
            referencedColumns: ["id"]
          },
        ]
      }
      stg_faturamento: {
        Row: {
          created_at: string
          dados: Json | null
          erro: string | null
          id: string
          lote_id: string | null
          status: string | null
        }
        Insert: {
          created_at?: string
          dados?: Json | null
          erro?: string | null
          id?: string
          lote_id?: string | null
          status?: string | null
        }
        Update: {
          created_at?: string
          dados?: Json | null
          erro?: string | null
          id?: string
          lote_id?: string | null
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "stg_faturamento_lote_id_fkey"
            columns: ["lote_id"]
            isOneToOne: false
            referencedRelation: "importacao_lotes"
            referencedColumns: ["id"]
          },
        ]
      }
      stg_financeiro_aberto: {
        Row: {
          created_at: string
          dados: Json | null
          erro: string | null
          id: string
          lote_id: string | null
          status: string | null
        }
        Insert: {
          created_at?: string
          dados?: Json | null
          erro?: string | null
          id?: string
          lote_id?: string | null
          status?: string | null
        }
        Update: {
          created_at?: string
          dados?: Json | null
          erro?: string | null
          id?: string
          lote_id?: string | null
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "stg_financeiro_aberto_lote_id_fkey"
            columns: ["lote_id"]
            isOneToOne: false
            referencedRelation: "importacao_lotes"
            referencedColumns: ["id"]
          },
        ]
      }
      stg_produtos_atualizado: {
        Row: {
          acao: string | null
          classe: string | null
          estoque: number | null
          fornecedor_nome: string | null
          grupo_nome: string | null
          igual_sku: string | null
          nome: string | null
          peso: number | null
          preco_custo: number | null
          preco_venda: number | null
          ref_fornecedor: string | null
          site_fornecedor: string | null
          sku_canonico: string | null
          sku_origem: string | null
          status: string | null
          un: string | null
          variacoes: string | null
        }
        Insert: {
          acao?: string | null
          classe?: string | null
          estoque?: number | null
          fornecedor_nome?: string | null
          grupo_nome?: string | null
          igual_sku?: string | null
          nome?: string | null
          peso?: number | null
          preco_custo?: number | null
          preco_venda?: number | null
          ref_fornecedor?: string | null
          site_fornecedor?: string | null
          sku_canonico?: string | null
          sku_origem?: string | null
          status?: string | null
          un?: string | null
          variacoes?: string | null
        }
        Update: {
          acao?: string | null
          classe?: string | null
          estoque?: number | null
          fornecedor_nome?: string | null
          grupo_nome?: string | null
          igual_sku?: string | null
          nome?: string | null
          peso?: number | null
          preco_custo?: number | null
          preco_venda?: number | null
          ref_fornecedor?: string | null
          site_fornecedor?: string | null
          sku_canonico?: string | null
          sku_origem?: string | null
          status?: string | null
          un?: string | null
          variacoes?: string | null
        }
        Relationships: []
      }
      suporte_anexos: {
        Row: {
          caminho_storage: string
          chamado_id: string
          created_at: string
          evento_id: string | null
          id: string
          is_screenshot: boolean
          nome_arquivo: string
          tamanho: number
          tipo_arquivo: string
          uploaded_by: string
        }
        Insert: {
          caminho_storage: string
          chamado_id: string
          created_at?: string
          evento_id?: string | null
          id?: string
          is_screenshot?: boolean
          nome_arquivo: string
          tamanho?: number
          tipo_arquivo: string
          uploaded_by: string
        }
        Update: {
          caminho_storage?: string
          chamado_id?: string
          created_at?: string
          evento_id?: string | null
          id?: string
          is_screenshot?: boolean
          nome_arquivo?: string
          tamanho?: number
          tipo_arquivo?: string
          uploaded_by?: string
        }
        Relationships: [
          {
            foreignKeyName: "suporte_anexos_chamado_id_fkey"
            columns: ["chamado_id"]
            isOneToOne: false
            referencedRelation: "suporte_chamados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "suporte_anexos_evento_id_fkey"
            columns: ["evento_id"]
            isOneToOne: false
            referencedRelation: "suporte_eventos"
            referencedColumns: ["id"]
          },
        ]
      }
      suporte_chamados: {
        Row: {
          abrangencia: Database["public"]["Enums"]["suporte_abrangencia"]
          causa_resolucao: Database["public"]["Enums"]["suporte_causa"] | null
          closed_at: string | null
          created_at: string
          decisao_observacao: string | null
          decisao_sugestao:
            | Database["public"]["Enums"]["suporte_decisao_sugestao"]
            | null
          descricao: string
          diagnostic_session_id: string | null
          duplicado_de_id: string | null
          frequencia: Database["public"]["Enums"]["suporte_frequencia"]
          github_commit_sha: string | null
          github_issue_url: string | null
          github_pr_url: string | null
          id: string
          impacto: Database["public"]["Enums"]["suporte_impacto"]
          modulo: string | null
          numero: string
          prioridade: Database["public"]["Enums"]["suporte_prioridade"] | null
          registro_relacionado_id: string | null
          registro_relacionado_tipo: string | null
          reportado_por_nome: string | null
          resolved_at: string | null
          responsavel_id: string | null
          resumo: string
          resumo_resolucao: string | null
          rota: string
          solicitante_id: string
          status: Database["public"]["Enums"]["suporte_status"]
          tipo: Database["public"]["Enums"]["suporte_tipo"]
          updated_at: string
          versao_corrigida: string | null
        }
        Insert: {
          abrangencia: Database["public"]["Enums"]["suporte_abrangencia"]
          causa_resolucao?: Database["public"]["Enums"]["suporte_causa"] | null
          closed_at?: string | null
          created_at?: string
          decisao_observacao?: string | null
          decisao_sugestao?:
            | Database["public"]["Enums"]["suporte_decisao_sugestao"]
            | null
          descricao: string
          diagnostic_session_id?: string | null
          duplicado_de_id?: string | null
          frequencia: Database["public"]["Enums"]["suporte_frequencia"]
          github_commit_sha?: string | null
          github_issue_url?: string | null
          github_pr_url?: string | null
          id?: string
          impacto: Database["public"]["Enums"]["suporte_impacto"]
          modulo?: string | null
          numero?: string
          prioridade?: Database["public"]["Enums"]["suporte_prioridade"] | null
          registro_relacionado_id?: string | null
          registro_relacionado_tipo?: string | null
          reportado_por_nome?: string | null
          resolved_at?: string | null
          responsavel_id?: string | null
          resumo: string
          resumo_resolucao?: string | null
          rota: string
          solicitante_id: string
          status?: Database["public"]["Enums"]["suporte_status"]
          tipo: Database["public"]["Enums"]["suporte_tipo"]
          updated_at?: string
          versao_corrigida?: string | null
        }
        Update: {
          abrangencia?: Database["public"]["Enums"]["suporte_abrangencia"]
          causa_resolucao?: Database["public"]["Enums"]["suporte_causa"] | null
          closed_at?: string | null
          created_at?: string
          decisao_observacao?: string | null
          decisao_sugestao?:
            | Database["public"]["Enums"]["suporte_decisao_sugestao"]
            | null
          descricao?: string
          diagnostic_session_id?: string | null
          duplicado_de_id?: string | null
          frequencia?: Database["public"]["Enums"]["suporte_frequencia"]
          github_commit_sha?: string | null
          github_issue_url?: string | null
          github_pr_url?: string | null
          id?: string
          impacto?: Database["public"]["Enums"]["suporte_impacto"]
          modulo?: string | null
          numero?: string
          prioridade?: Database["public"]["Enums"]["suporte_prioridade"] | null
          registro_relacionado_id?: string | null
          registro_relacionado_tipo?: string | null
          reportado_por_nome?: string | null
          resolved_at?: string | null
          responsavel_id?: string | null
          resumo?: string
          resumo_resolucao?: string | null
          rota?: string
          solicitante_id?: string
          status?: Database["public"]["Enums"]["suporte_status"]
          tipo?: Database["public"]["Enums"]["suporte_tipo"]
          updated_at?: string
          versao_corrigida?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "suporte_chamados_duplicado_de_id_fkey"
            columns: ["duplicado_de_id"]
            isOneToOne: false
            referencedRelation: "suporte_chamados"
            referencedColumns: ["id"]
          },
        ]
      }
      suporte_diagnosticos: {
        Row: {
          ambiente: string | null
          chamado_id: string
          conectividade: string | null
          contexto_tela: Json | null
          created_at: string
          erro_codigo: string | null
          erro_correlation_id: string | null
          erro_http_status: number | null
          erro_mensagem_amigavel: string | null
          erro_operacao: string | null
          erro_stack_trace: string | null
          erros_recentes: Json | null
          idioma: string | null
          navegador: string | null
          requisicoes_rede: Json | null
          sistema_operacional: string | null
          url_relativa: string | null
          versao_build: string | null
          viewport: string | null
        }
        Insert: {
          ambiente?: string | null
          chamado_id: string
          conectividade?: string | null
          contexto_tela?: Json | null
          created_at?: string
          erro_codigo?: string | null
          erro_correlation_id?: string | null
          erro_http_status?: number | null
          erro_mensagem_amigavel?: string | null
          erro_operacao?: string | null
          erro_stack_trace?: string | null
          erros_recentes?: Json | null
          idioma?: string | null
          navegador?: string | null
          requisicoes_rede?: Json | null
          sistema_operacional?: string | null
          url_relativa?: string | null
          versao_build?: string | null
          viewport?: string | null
        }
        Update: {
          ambiente?: string | null
          chamado_id?: string
          conectividade?: string | null
          contexto_tela?: Json | null
          created_at?: string
          erro_codigo?: string | null
          erro_correlation_id?: string | null
          erro_http_status?: number | null
          erro_mensagem_amigavel?: string | null
          erro_operacao?: string | null
          erro_stack_trace?: string | null
          erros_recentes?: Json | null
          idioma?: string | null
          navegador?: string | null
          requisicoes_rede?: Json | null
          sistema_operacional?: string | null
          url_relativa?: string | null
          versao_build?: string | null
          viewport?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "suporte_diagnosticos_chamado_id_fkey"
            columns: ["chamado_id"]
            isOneToOne: true
            referencedRelation: "suporte_chamados"
            referencedColumns: ["id"]
          },
        ]
      }
      suporte_eventos: {
        Row: {
          autor_id: string
          chamado_id: string
          created_at: string
          dados_anteriores: Json | null
          dados_novos: Json | null
          id: string
          mensagem: string | null
          tipo: Database["public"]["Enums"]["suporte_evento_tipo"]
          visibilidade: string
        }
        Insert: {
          autor_id: string
          chamado_id: string
          created_at?: string
          dados_anteriores?: Json | null
          dados_novos?: Json | null
          id?: string
          mensagem?: string | null
          tipo: Database["public"]["Enums"]["suporte_evento_tipo"]
          visibilidade?: string
        }
        Update: {
          autor_id?: string
          chamado_id?: string
          created_at?: string
          dados_anteriores?: Json | null
          dados_novos?: Json | null
          id?: string
          mensagem?: string | null
          tipo?: Database["public"]["Enums"]["suporte_evento_tipo"]
          visibilidade?: string
        }
        Relationships: [
          {
            foreignKeyName: "suporte_eventos_chamado_id_fkey"
            columns: ["chamado_id"]
            isOneToOne: false
            referencedRelation: "suporte_chamados"
            referencedColumns: ["id"]
          },
        ]
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
      transportadoras: {
        Row: {
          ativo: boolean
          bairro: string | null
          cep: string | null
          cidade: string | null
          complemento: string | null
          contato: string | null
          cpf_cnpj: string | null
          created_at: string
          deleted_at: string | null
          deleted_by: string | null
          email: string | null
          id: string
          logradouro: string | null
          modalidade: string | null
          motivo_inativacao: string | null
          nome_fantasia: string | null
          nome_razao_social: string
          numero: string | null
          observacoes: string | null
          prazo_medio: string | null
          telefone: string | null
          tipo_pessoa: string
          uf: string | null
          updated_at: string
        }
        Insert: {
          ativo?: boolean
          bairro?: string | null
          cep?: string | null
          cidade?: string | null
          complemento?: string | null
          contato?: string | null
          cpf_cnpj?: string | null
          created_at?: string
          deleted_at?: string | null
          deleted_by?: string | null
          email?: string | null
          id?: string
          logradouro?: string | null
          modalidade?: string | null
          motivo_inativacao?: string | null
          nome_fantasia?: string | null
          nome_razao_social: string
          numero?: string | null
          observacoes?: string | null
          prazo_medio?: string | null
          telefone?: string | null
          tipo_pessoa?: string
          uf?: string | null
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          bairro?: string | null
          cep?: string | null
          cidade?: string | null
          complemento?: string | null
          contato?: string | null
          cpf_cnpj?: string | null
          created_at?: string
          deleted_at?: string | null
          deleted_by?: string | null
          email?: string | null
          id?: string
          logradouro?: string | null
          modalidade?: string | null
          motivo_inativacao?: string | null
          nome_fantasia?: string | null
          nome_razao_social?: string
          numero?: string | null
          observacoes?: string | null
          prazo_medio?: string | null
          telefone?: string | null
          tipo_pessoa?: string
          uf?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      unidades_medida: {
        Row: {
          ativo: boolean
          codigo: string
          created_at: string
          descricao: string
          id: string
          observacoes: string | null
          sigla: string | null
          updated_at: string
        }
        Insert: {
          ativo?: boolean
          codigo: string
          created_at?: string
          descricao: string
          id?: string
          observacoes?: string | null
          sigla?: string | null
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          codigo?: string
          created_at?: string
          descricao?: string
          id?: string
          observacoes?: string | null
          sigla?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      user_empresas: {
        Row: {
          created_at: string
          empresa_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          empresa_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          empresa_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_empresas_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
      user_permissions: {
        Row: {
          action: string
          allowed: boolean
          created_at: string
          expires_at: string | null
          granted_at: string
          granted_by: string | null
          id: string
          motivo: string | null
          resource: string
          updated_at: string
          updated_by: string | null
          user_id: string
        }
        Insert: {
          action: string
          allowed?: boolean
          created_at?: string
          expires_at?: string | null
          granted_at?: string
          granted_by?: string | null
          id?: string
          motivo?: string | null
          resource: string
          updated_at?: string
          updated_by?: string | null
          user_id: string
        }
        Update: {
          action?: string
          allowed?: boolean
          created_at?: string
          expires_at?: string | null
          granted_at?: string
          granted_by?: string | null
          id?: string
          motivo?: string | null
          resource?: string
          updated_at?: string
          updated_by?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_preferences: {
        Row: {
          columns_config: Json | null
          id: string
          module_key: string
          updated_at: string
          user_id: string
        }
        Insert: {
          columns_config?: Json | null
          id?: string
          module_key: string
          updated_at?: string
          user_id: string
        }
        Update: {
          columns_config?: Json | null
          id?: string
          module_key?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      webhooks_deliveries: {
        Row: {
          endpoint_id: string
          enfileirado_em: string
          evento: string
          finalizado_em: string | null
          http_status: number | null
          id: string
          payload: Json
          proxima_tentativa_em: string | null
          signature: string | null
          status: string
          tentativas: number
          ultimo_erro: string | null
        }
        Insert: {
          endpoint_id: string
          enfileirado_em?: string
          evento: string
          finalizado_em?: string | null
          http_status?: number | null
          id?: string
          payload: Json
          proxima_tentativa_em?: string | null
          signature?: string | null
          status?: string
          tentativas?: number
          ultimo_erro?: string | null
        }
        Update: {
          endpoint_id?: string
          enfileirado_em?: string
          evento?: string
          finalizado_em?: string | null
          http_status?: number | null
          id?: string
          payload?: Json
          proxima_tentativa_em?: string | null
          signature?: string | null
          status?: string
          tentativas?: number
          ultimo_erro?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "webhooks_deliveries_endpoint_id_fkey"
            columns: ["endpoint_id"]
            isOneToOne: false
            referencedRelation: "webhooks_endpoints"
            referencedColumns: ["id"]
          },
        ]
      }
      webhooks_endpoints: {
        Row: {
          ativo: boolean
          created_at: string
          criado_por: string | null
          descricao: string | null
          eventos: string[]
          id: string
          nome: string
          secret_hash: string
          total_falha: number
          total_sucesso: number
          ultimo_disparo_em: string | null
          ultimo_status: string | null
          updated_at: string
          url: string
        }
        Insert: {
          ativo?: boolean
          created_at?: string
          criado_por?: string | null
          descricao?: string | null
          eventos?: string[]
          id?: string
          nome: string
          secret_hash: string
          total_falha?: number
          total_sucesso?: number
          ultimo_disparo_em?: string | null
          ultimo_status?: string | null
          updated_at?: string
          url: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          criado_por?: string | null
          descricao?: string | null
          eventos?: string[]
          id?: string
          nome?: string
          secret_hash?: string
          total_falha?: number
          total_sucesso?: number
          ultimo_disparo_em?: string | null
          ultimo_status?: string | null
          updated_at?: string
          url?: string
        }
        Relationships: []
      }
      workbook_geracoes: {
        Row: {
          arquivo_path: string | null
          competencia_final: string | null
          competencia_inicial: string | null
          created_at: string | null
          empresa_id: string | null
          fechamento_id_final: string | null
          fechamento_id_inicial: string | null
          gerado_em: string | null
          gerado_por: string | null
          hash_geracao: string | null
          id: string
          modo_geracao: string | null
          observacoes: string | null
          parametros_json: Json | null
          status: string | null
          template_id: string
          updated_at: string | null
        }
        Insert: {
          arquivo_path?: string | null
          competencia_final?: string | null
          competencia_inicial?: string | null
          created_at?: string | null
          empresa_id?: string | null
          fechamento_id_final?: string | null
          fechamento_id_inicial?: string | null
          gerado_em?: string | null
          gerado_por?: string | null
          hash_geracao?: string | null
          id?: string
          modo_geracao?: string | null
          observacoes?: string | null
          parametros_json?: Json | null
          status?: string | null
          template_id: string
          updated_at?: string | null
        }
        Update: {
          arquivo_path?: string | null
          competencia_final?: string | null
          competencia_inicial?: string | null
          created_at?: string | null
          empresa_id?: string | null
          fechamento_id_final?: string | null
          fechamento_id_inicial?: string | null
          gerado_em?: string | null
          gerado_por?: string | null
          hash_geracao?: string | null
          id?: string
          modo_geracao?: string | null
          observacoes?: string | null
          parametros_json?: Json | null
          status?: string | null
          template_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "workbook_geracoes_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "workbook_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      workbook_parametros_anuais: {
        Row: {
          ano: number
          crescimento_meta: number
          empresa_id: string
          id: string
          limite_faturamento: number
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          ano: number
          crescimento_meta?: number
          empresa_id?: string
          id?: string
          limite_faturamento?: number
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          ano?: number
          crescimento_meta?: number
          empresa_id?: string
          id?: string
          limite_faturamento?: number
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      workbook_templates: {
        Row: {
          arquivo_path: string
          ativo: boolean | null
          codigo: string
          created_at: string | null
          estrutura_json: Json | null
          id: string
          nome: string
          updated_at: string | null
          versao: string
        }
        Insert: {
          arquivo_path?: string
          ativo?: boolean | null
          codigo: string
          created_at?: string | null
          estrutura_json?: Json | null
          id?: string
          nome: string
          updated_at?: string | null
          versao?: string
        }
        Update: {
          arquivo_path?: string
          ativo?: boolean | null
          codigo?: string
          created_at?: string | null
          estrutura_json?: Json | null
          id?: string
          nome?: string
          updated_at?: string | null
          versao?: string
        }
        Relationships: []
      }
      workbook_valores_mensais: {
        Row: {
          chave: string
          competencia: string
          empresa_id: string
          fonte: string
          id: string
          metrica: string
          observacao: string | null
          updated_at: string
          updated_by: string | null
          valor: number
        }
        Insert: {
          chave?: string
          competencia: string
          empresa_id?: string
          fonte?: string
          id?: string
          metrica: string
          observacao?: string | null
          updated_at?: string
          updated_by?: string | null
          valor: number
        }
        Update: {
          chave?: string
          competencia?: string
          empresa_id?: string
          fonte?: string
          id?: string
          metrica?: string
          observacao?: string | null
          updated_at?: string
          updated_by?: string | null
          valor?: number
        }
        Relationships: []
      }
    }
    Views: {
      empresa_config_public_view: {
        Row: {
          bairro: string | null
          cep: string | null
          cidade: string | null
          cnpj: string | null
          complemento: string | null
          cor_primaria: string | null
          cor_secundaria: string | null
          email: string | null
          inscricao_estadual: string | null
          inscricao_municipal: string | null
          logo_url: string | null
          logradouro: string | null
          marca_subtitulo: string | null
          marca_texto: string | null
          nome_fantasia: string | null
          numero: string | null
          razao_social: string | null
          simbolo_url: string | null
          site: string | null
          telefone: string | null
          uf: string | null
          whatsapp: string | null
        }
        Relationships: []
      }
      funcionarios_basico: {
        Row: {
          ativo: boolean | null
          cargo: string | null
          created_at: string | null
          departamento: string | null
          id: string | null
          nome: string | null
          updated_at: string | null
        }
        Insert: {
          ativo?: boolean | null
          cargo?: string | null
          created_at?: string | null
          departamento?: string | null
          id?: string | null
          nome?: string | null
          updated_at?: string | null
        }
        Update: {
          ativo?: boolean | null
          cargo?: string | null
          created_at?: string | null
          departamento?: string | null
          id?: string | null
          nome?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      orcamentos_itens_public_view: {
        Row: {
          codigo_snapshot: string | null
          descricao_snapshot: string | null
          id: string | null
          orcamento_id: string | null
          peso_total: number | null
          peso_unitario: number | null
          quantidade: number | null
          unidade: string | null
          valor_total: number | null
          valor_unitario: number | null
          variacao: string | null
        }
        Relationships: [
          {
            foreignKeyName: "orcamentos_itens_orcamento_id_fkey"
            columns: ["orcamento_id"]
            isOneToOne: false
            referencedRelation: "orcamentos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orcamentos_itens_orcamento_id_fkey"
            columns: ["orcamento_id"]
            isOneToOne: false
            referencedRelation: "orcamentos_public_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orcamentos_itens_orcamento_id_fkey"
            columns: ["orcamento_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_comercial"
            referencedColumns: ["orcamento_id"]
          },
        ]
      }
      orcamentos_public_view: {
        Row: {
          ativo: boolean | null
          cliente_snapshot: Json | null
          data_orcamento: string | null
          desconto: number | null
          frete_tipo: string | null
          frete_valor: number | null
          id: string | null
          imposto_ipi: number | null
          imposto_st: number | null
          modalidade: string | null
          numero: string | null
          observacoes: string | null
          outras_despesas: number | null
          pagamento: string | null
          peso_total: number | null
          prazo_entrega: string | null
          prazo_pagamento: string | null
          public_token: string | null
          quantidade_total: number | null
          servico_frete: string | null
          status: string | null
          validade: string | null
          valor_total: number | null
        }
        Insert: {
          ativo?: boolean | null
          cliente_snapshot?: Json | null
          data_orcamento?: string | null
          desconto?: number | null
          frete_tipo?: string | null
          frete_valor?: number | null
          id?: string | null
          imposto_ipi?: number | null
          imposto_st?: number | null
          modalidade?: string | null
          numero?: string | null
          observacoes?: string | null
          outras_despesas?: number | null
          pagamento?: string | null
          peso_total?: number | null
          prazo_entrega?: string | null
          prazo_pagamento?: string | null
          public_token?: string | null
          quantidade_total?: number | null
          servico_frete?: string | null
          status?: string | null
          validade?: string | null
          valor_total?: number | null
        }
        Update: {
          ativo?: boolean | null
          cliente_snapshot?: Json | null
          data_orcamento?: string | null
          desconto?: number | null
          frete_tipo?: string | null
          frete_valor?: number | null
          id?: string | null
          imposto_ipi?: number | null
          imposto_st?: number | null
          modalidade?: string | null
          numero?: string | null
          observacoes?: string | null
          outras_despesas?: number | null
          pagamento?: string | null
          peso_total?: number | null
          prazo_entrega?: string | null
          prazo_pagamento?: string | null
          public_token?: string | null
          quantidade_total?: number | null
          servico_frete?: string | null
          status?: string | null
          validade?: string | null
          valor_total?: number | null
        }
        Relationships: []
      }
      v_admin_audit_unified: {
        Row: {
          ator_id: string | null
          created_at: string | null
          entidade: string | null
          entidade_id: string | null
          id: string | null
          ip_address: string | null
          motivo: string | null
          origem: string | null
          payload: Json | null
          target_user_id: string | null
          tipo_acao: string | null
          user_agent: string | null
        }
        Relationships: []
      }
      v_nfe_portal: {
        Row: {
          cancelamento_recebido_at: string | null
          chave_acesso: string | null
          ciencia_automatica_at: string | null
          cnpj_destinatario: string | null
          cnpj_emitente: string | null
          created_at: string | null
          data_emissao: string | null
          id: string | null
          nome_destinatario: string | null
          nome_emitente: string | null
          nota_fiscal_id: string | null
          nsu: string | null
          numero: string | null
          processado: boolean | null
          serie: string | null
          status_interno: string | null
          status_manifestacao: string | null
          status_sefaz: string | null
          tem_xml: boolean | null
          tipo_documento: string | null
          tipo_operacao: string | null
          uf_emitente: string | null
          updated_at: string | null
          valor_total: number | null
          xml_importado: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "nfe_distribuicao_nota_fiscal_id_fkey"
            columns: ["nota_fiscal_id"]
            isOneToOne: false
            referencedRelation: "notas_fiscais"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "nfe_distribuicao_nota_fiscal_id_fkey"
            columns: ["nota_fiscal_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_comercial"
            referencedColumns: ["nf_id"]
          },
          {
            foreignKeyName: "nfe_distribuicao_nota_fiscal_id_fkey"
            columns: ["nota_fiscal_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_fiscal"
            referencedColumns: ["nf_id"]
          },
        ]
      }
      v_trilha_comercial: {
        Row: {
          cliente_id: string | null
          cliente_nome: string | null
          criado_em: string | null
          nf_id: string | null
          nf_numero: string | null
          nf_status: string | null
          orcamento_id: string | null
          orcamento_numero: string | null
          orcamento_status: string | null
          pedido_id: string | null
          pedido_numero: string | null
          pedido_status: string | null
          status_faturamento: string | null
          valor_nf: number | null
          valor_orcamento: number | null
          valor_pedido: number | null
        }
        Relationships: [
          {
            foreignKeyName: "orcamentos_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
        ]
      }
      v_trilha_compras: {
        Row: {
          compra_id: string | null
          compra_numero: string | null
          compra_status: string | null
          compra_valor_total: number | null
          cotacao_id: string | null
          cotacao_numero: string | null
          cotacao_status: string | null
          data_entrega_real: string | null
          fornecedor_id: string | null
          fornecedor_nome: string | null
          pedido_id: string | null
          pedido_numero: string | null
          pedido_status: string | null
          pedido_valor_total: number | null
        }
        Relationships: [
          {
            foreignKeyName: "pedidos_compra_fornecedor_id_fkey"
            columns: ["fornecedor_id"]
            isOneToOne: false
            referencedRelation: "fornecedores"
            referencedColumns: ["id"]
          },
        ]
      }
      v_trilha_fiscal: {
        Row: {
          data_emissao: string | null
          devolucoes_ids: string[] | null
          estoque_movimento_ids: string[] | null
          eventos_count: number | null
          financeiro_lancamento_ids: string[] | null
          nf_id: string | null
          nf_referenciada_id: string | null
          numero: string | null
          ordem_venda_id: string | null
          origem: string | null
          status: string | null
          status_sefaz: string | null
          tipo: string | null
          tipo_operacao: string | null
          valor_total: number | null
        }
        Insert: {
          data_emissao?: string | null
          devolucoes_ids?: never
          estoque_movimento_ids?: never
          eventos_count?: never
          financeiro_lancamento_ids?: never
          nf_id?: string | null
          nf_referenciada_id?: string | null
          numero?: string | null
          ordem_venda_id?: string | null
          origem?: string | null
          status?: string | null
          status_sefaz?: string | null
          tipo?: string | null
          tipo_operacao?: string | null
          valor_total?: number | null
        }
        Update: {
          data_emissao?: string | null
          devolucoes_ids?: never
          estoque_movimento_ids?: never
          eventos_count?: never
          financeiro_lancamento_ids?: never
          nf_id?: string | null
          nf_referenciada_id?: string | null
          numero?: string | null
          ordem_venda_id?: string | null
          origem?: string | null
          status?: string | null
          status_sefaz?: string | null
          tipo?: string | null
          tipo_operacao?: string | null
          valor_total?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "notas_fiscais_nf_referenciada_id_fkey"
            columns: ["nf_referenciada_id"]
            isOneToOne: false
            referencedRelation: "notas_fiscais"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notas_fiscais_nf_referenciada_id_fkey"
            columns: ["nf_referenciada_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_comercial"
            referencedColumns: ["nf_id"]
          },
          {
            foreignKeyName: "notas_fiscais_nf_referenciada_id_fkey"
            columns: ["nf_referenciada_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_fiscal"
            referencedColumns: ["nf_id"]
          },
          {
            foreignKeyName: "notas_fiscais_ordem_venda_id_fkey"
            columns: ["ordem_venda_id"]
            isOneToOne: false
            referencedRelation: "ordens_venda"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notas_fiscais_ordem_venda_id_fkey"
            columns: ["ordem_venda_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_comercial"
            referencedColumns: ["pedido_id"]
          },
          {
            foreignKeyName: "notas_fiscais_ordem_venda_id_fkey"
            columns: ["ordem_venda_id"]
            isOneToOne: false
            referencedRelation: "vw_entregas_consolidadas"
            referencedColumns: ["ordem_venda_id"]
          },
        ]
      }
      v_trilha_logistica: {
        Row: {
          codigo_rastreio: string | null
          compra_id: string | null
          ordem_venda_id: string | null
          ordem_venda_numero: string | null
          origem: string | null
          pedido_compra_id: string | null
          pedido_compra_numero: string | null
          recebimento_id: string | null
          remessa_id: string | null
          status_transporte: string | null
        }
        Relationships: []
      }
      vw_apresentacao_aging_consolidado: {
        Row: {
          competencia: string | null
          cp_aberto: number | null
          cr_aberto: number | null
          valor_atual: number | null
        }
        Relationships: []
      }
      vw_apresentacao_backorder: {
        Row: {
          competencia: string | null
          qtd_pedidos_pendentes: number | null
          valor_atual: number | null
          valor_backorder: number | null
        }
        Relationships: []
      }
      vw_apresentacao_balanco_gerencial: {
        Row: {
          ativo_circulante: number | null
          competencia: string | null
          passivo_circulante: number | null
          valor_atual: number | null
        }
        Relationships: []
      }
      vw_apresentacao_bancos_detalhado: {
        Row: {
          banco_nome: string | null
          competencia: string | null
          conta_id: string | null
          descricao: string | null
          valor_atual: number | null
        }
        Relationships: []
      }
      vw_apresentacao_bridge_ebitda: {
        Row: {
          competencia: string | null
          impacto_negativo: number | null
          impacto_positivo: number | null
          valor_atual: number | null
        }
        Relationships: []
      }
      vw_apresentacao_bridge_lucro_liquido: {
        Row: {
          competencia: string | null
          despesas: number | null
          lucro_operacional: number | null
          valor_atual: number | null
        }
        Relationships: []
      }
      vw_apresentacao_capital_giro: {
        Row: {
          capital_giro_liquido: number | null
          competencia: string | null
          cp_aberto: number | null
          cr_aberto: number | null
        }
        Relationships: []
      }
      vw_apresentacao_confronto_trimestral: {
        Row: {
          ano: string | null
          despesa: number | null
          receita: number | null
          resultado: number | null
          trimestre: string | null
        }
        Relationships: []
      }
      vw_apresentacao_debt: {
        Row: {
          competencia: string | null
          valor_atual: number | null
        }
        Relationships: []
      }
      vw_apresentacao_despesas: {
        Row: {
          competencia: string | null
          quantidade: number | null
          total_pago: number | null
          valor_atual: number | null
        }
        Relationships: []
      }
      vw_apresentacao_dre_gerencial: {
        Row: {
          competencia: string | null
          linha: string | null
          valor_atual: number | null
        }
        Relationships: []
      }
      vw_apresentacao_dre_waterfall: {
        Row: {
          competencia: string | null
          ordem: number | null
          rotulo: string | null
          tipo: string | null
          valor: number | null
        }
        Relationships: []
      }
      vw_apresentacao_faturamento: {
        Row: {
          competencia: string | null
          quantidade_nfs: number | null
          total_faturado: number | null
          valor_atual: number | null
        }
        Relationships: []
      }
      vw_apresentacao_fluxo_caixa: {
        Row: {
          competencia: string | null
          entradas: number | null
          fluxo_liquido: number | null
          saidas: number | null
          valor_atual: number | null
        }
        Relationships: []
      }
      vw_apresentacao_fopag: {
        Row: {
          competencia: string | null
          folha_pagamento: number | null
          funcionarios: number | null
          retiradas_socios: number | null
          valor_atual: number | null
        }
        Relationships: []
      }
      vw_apresentacao_highlights: {
        Row: {
          backorder_pedidos: number | null
          backorder_valor: number | null
          caixa_total: number | null
          competencia: string | null
          despesa: number | null
          faturamento: number | null
          resultado: number | null
          rol: number | null
        }
        Relationships: []
      }
      vw_apresentacao_highlights_financeiros: {
        Row: {
          competencia: string | null
          despesa_atual: number | null
          pago: number | null
          recebido: number | null
          receita_atual: number | null
          resultado: number | null
          valor_atual: number | null
        }
        Relationships: []
      }
      vw_apresentacao_inadimplencia: {
        Row: {
          competencia: string | null
          pct_inadimplencia: number | null
          valor_atual: number | null
          valor_inadimplente: number | null
        }
        Relationships: []
      }
      vw_apresentacao_lucro_produto_cliente: {
        Row: {
          competencia: string | null
          maior_cliente: string | null
          maior_produto: string | null
          valor_atual: number | null
        }
        Relationships: []
      }
      vw_apresentacao_lucro_top10: {
        Row: {
          dimensao: string | null
          posicao: number | null
          rotulo: string | null
          valor: number | null
        }
        Relationships: []
      }
      vw_apresentacao_performance_comercial_canal: {
        Row: {
          canal: string | null
          competencia: string | null
          valor_atual: number | null
        }
        Relationships: []
      }
      vw_apresentacao_receita_vs_despesa: {
        Row: {
          competencia: string | null
          despesa_atual: number | null
          receita_atual: number | null
          valor_atual: number | null
        }
        Relationships: []
      }
      vw_apresentacao_redes_sociais: {
        Row: {
          competencia: string | null
          indisponivel: boolean | null
          motivo: string | null
          seguidores_novos: number | null
          valor_atual: number | null
        }
        Relationships: []
      }
      vw_apresentacao_resultado_financeiro: {
        Row: {
          competencia: string | null
          despesas_financeiras: number | null
          receitas_financeiras: number | null
          valor_atual: number | null
        }
        Relationships: []
      }
      vw_apresentacao_rol_caixa: {
        Row: {
          cobertura_pct: number | null
          competencia: string | null
          rol: number | null
          valor_atual: number | null
        }
        Relationships: []
      }
      vw_apresentacao_slide_uso: {
        Row: {
          slide_codigo: string | null
          total_desselecionado: number | null
          total_gerado: number | null
          total_selecionado: number | null
          ultimo_uso_em: string | null
        }
        Relationships: []
      }
      vw_apresentacao_social_evolucao: {
        Row: {
          alcance: number | null
          competencia: string | null
          engajamento: number | null
          plataforma: string | null
          seguidores: number | null
        }
        Relationships: []
      }
      vw_apresentacao_top_clientes: {
        Row: {
          cliente_lider: string | null
          competencia: string | null
          valor_atual: number | null
          valor_lider: number | null
        }
        Relationships: []
      }
      vw_apresentacao_top_fornecedores: {
        Row: {
          competencia: string | null
          fornecedor_lider: string | null
          valor_atual: number | null
          valor_lider: number | null
        }
        Relationships: []
      }
      vw_apresentacao_tributos: {
        Row: {
          competencia: string | null
          valor_atual: number | null
        }
        Relationships: []
      }
      vw_apresentacao_variacao_estoque: {
        Row: {
          competencia: string | null
          custo_unitario_medio: number | null
          quantidade_itens: number | null
          valor_atual: number | null
        }
        Relationships: []
      }
      vw_apresentacao_venda_estado: {
        Row: {
          competencia: string | null
          estado_lider: string | null
          valor_atual: number | null
          valor_lider: number | null
        }
        Relationships: []
      }
      vw_cartao_fatura_total: {
        Row: {
          cartao_fatura_id: string | null
          qtd_lancamentos: number | null
          valor_total: number | null
        }
        Relationships: [
          {
            foreignKeyName: "financeiro_lancamentos_cartao_fatura_id_fkey"
            columns: ["cartao_fatura_id"]
            isOneToOne: false
            referencedRelation: "cartao_faturas"
            referencedColumns: ["id"]
          },
        ]
      }
      vw_conciliacao_eventos_financeiros: {
        Row: {
          baixa_id: string | null
          cliente_id: string | null
          conciliacao_data: string | null
          conciliacao_extrato_referencia: string | null
          conciliacao_status: string | null
          conta_bancaria_id: string | null
          conta_descricao: string | null
          data_baixa: string | null
          estornada_em: string | null
          forma_pagamento: string | null
          fornecedor_id: string | null
          lancamento_descricao: string | null
          lancamento_id: string | null
          lancamento_tipo: string | null
          valor_pago: number | null
        }
        Relationships: [
          {
            foreignKeyName: "financeiro_baixas_conta_bancaria_id_fkey"
            columns: ["conta_bancaria_id"]
            isOneToOne: false
            referencedRelation: "contas_bancarias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_baixas_conta_bancaria_id_fkey"
            columns: ["conta_bancaria_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_bancos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_baixas_conta_bancaria_id_fkey"
            columns: ["conta_bancaria_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_bancos_saldo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_baixas_lancamento_id_fkey"
            columns: ["lancamento_id"]
            isOneToOne: false
            referencedRelation: "financeiro_lancamentos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_baixas_lancamento_id_fkey"
            columns: ["lancamento_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_aging_cp"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_baixas_lancamento_id_fkey"
            columns: ["lancamento_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_aging_cr"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_lancamentos_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_lancamentos_fornecedor_id_fkey"
            columns: ["fornecedor_id"]
            isOneToOne: false
            referencedRelation: "fornecedores"
            referencedColumns: ["id"]
          },
        ]
      }
      vw_entregas_consolidadas: {
        Row: {
          cidade: string | null
          cliente: string | null
          cliente_id: string | null
          data_entrega: string | null
          data_expedicao: string | null
          numero_pedido: string | null
          ordem_venda_id: string | null
          peso_total: number | null
          previsao_entrega: string | null
          previsao_envio: string | null
          status_consolidado: string | null
          tem_divergencia_quantidade: boolean | null
          total_remessas: number | null
          total_volumes: number | null
          transportadora: string | null
          transportadora_principal_id: string | null
          uf: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ordens_venda_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "remessas_transportadora_id_fkey"
            columns: ["transportadora_principal_id"]
            isOneToOne: false
            referencedRelation: "transportadoras"
            referencedColumns: ["id"]
          },
        ]
      }
      vw_estoque_posicao: {
        Row: {
          ativo: boolean | null
          codigo_interno: string | null
          estoque_atual: number | null
          estoque_minimo: number | null
          estoque_reservado: number | null
          preco_custo: number | null
          preco_venda: number | null
          produto_id: string | null
          produto_nome: string | null
          sku: string | null
          unidade_medida: string | null
          variacoes: string[] | null
        }
        Relationships: []
      }
      vw_fluxo_caixa_financeiro: {
        Row: {
          baixa_id: string | null
          categoria: string | null
          cliente_id: string | null
          conta_bancaria_id: string | null
          data_ref: string | null
          descricao: string | null
          fornecedor_id: string | null
          lancamento_id: string | null
          status: string | null
          tipo: string | null
          valor: number | null
        }
        Relationships: []
      }
      vw_orcamento_itens_saldo: {
        Row: {
          faturado_a_mais: boolean | null
          notas: string[] | null
          orcamento_id: string | null
          orcamento_item_id: string | null
          produto_id: string | null
          quantidade: number | null
          quantidade_faturada: number | null
          saldo: number | null
        }
        Relationships: [
          {
            foreignKeyName: "orcamentos_itens_orcamento_id_fkey"
            columns: ["orcamento_id"]
            isOneToOne: false
            referencedRelation: "orcamentos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orcamentos_itens_orcamento_id_fkey"
            columns: ["orcamento_id"]
            isOneToOne: false
            referencedRelation: "orcamentos_public_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orcamentos_itens_orcamento_id_fkey"
            columns: ["orcamento_id"]
            isOneToOne: false
            referencedRelation: "v_trilha_comercial"
            referencedColumns: ["orcamento_id"]
          },
          {
            foreignKeyName: "orcamentos_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "produtos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orcamentos_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_estoque_posicao"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "orcamentos_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "orcamentos_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque_critico"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "orcamentos_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque_giro"
            referencedColumns: ["produto_id"]
          },
          {
            foreignKeyName: "orcamentos_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_estoque_posicao"
            referencedColumns: ["produto_id"]
          },
        ]
      }
      vw_recebimentos_consolidado: {
        Row: {
          data_recebimento: string | null
          fornecedor: string | null
          fornecedor_id: string | null
          nf_vinculada: string | null
          numero_compra: string | null
          pedido_compra_id: string | null
          pendencia: number | null
          previsao_entrega: string | null
          quantidade_pedida: number | null
          quantidade_recebida: number | null
          responsavel_id: string | null
          responsavel_nome: string | null
          status_logistico: string | null
          tem_consolidacao_real: boolean | null
          tem_divergencia: boolean | null
          total_recebimentos: number | null
        }
        Relationships: [
          {
            foreignKeyName: "pedidos_compra_fornecedor_id_fkey"
            columns: ["fornecedor_id"]
            isOneToOne: false
            referencedRelation: "fornecedores"
            referencedColumns: ["id"]
          },
        ]
      }
      vw_workbook_aging_cp: {
        Row: {
          data_vencimento: string | null
          descricao: string | null
          fornecedor_id: string | null
          id: string | null
          saldo_aberto: number | null
          status: string | null
          valor: number | null
          valor_pago: number | null
        }
        Insert: {
          data_vencimento?: string | null
          descricao?: string | null
          fornecedor_id?: string | null
          id?: string | null
          saldo_aberto?: never
          status?: string | null
          valor?: number | null
          valor_pago?: never
        }
        Update: {
          data_vencimento?: string | null
          descricao?: string | null
          fornecedor_id?: string | null
          id?: string | null
          saldo_aberto?: never
          status?: string | null
          valor?: number | null
          valor_pago?: never
        }
        Relationships: [
          {
            foreignKeyName: "financeiro_lancamentos_fornecedor_id_fkey"
            columns: ["fornecedor_id"]
            isOneToOne: false
            referencedRelation: "fornecedores"
            referencedColumns: ["id"]
          },
        ]
      }
      vw_workbook_aging_cr: {
        Row: {
          cliente_id: string | null
          data_vencimento: string | null
          descricao: string | null
          id: string | null
          saldo_aberto: number | null
          status: string | null
          valor: number | null
          valor_pago: number | null
        }
        Insert: {
          cliente_id?: string | null
          data_vencimento?: string | null
          descricao?: string | null
          id?: string | null
          saldo_aberto?: never
          status?: string | null
          valor?: number | null
          valor_pago?: never
        }
        Update: {
          cliente_id?: string | null
          data_vencimento?: string | null
          descricao?: string | null
          id?: string | null
          saldo_aberto?: never
          status?: string | null
          valor?: number | null
          valor_pago?: never
        }
        Relationships: [
          {
            foreignKeyName: "financeiro_lancamentos_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
        ]
      }
      vw_workbook_bancos: {
        Row: {
          agencia: string | null
          ativo: boolean | null
          banco_nome: string | null
          conta: string | null
          descricao: string | null
          id: string | null
          saldo_atual: number | null
        }
        Relationships: []
      }
      vw_workbook_bancos_saldo: {
        Row: {
          agencia: string | null
          banco_nome: string | null
          conta: string | null
          descricao: string | null
          id: string | null
          saldo_atual: number | null
        }
        Relationships: []
      }
      vw_workbook_caixa_evolutivo: {
        Row: {
          competencia: string | null
          conta_bancaria_id: string | null
          conta_descricao: string | null
          saldo_final: number | null
          saldo_inicial: number | null
          variacao_mes: number | null
        }
        Relationships: [
          {
            foreignKeyName: "caixa_movimentos_conta_bancaria_id_fkey"
            columns: ["conta_bancaria_id"]
            isOneToOne: false
            referencedRelation: "contas_bancarias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "caixa_movimentos_conta_bancaria_id_fkey"
            columns: ["conta_bancaria_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_bancos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "caixa_movimentos_conta_bancaria_id_fkey"
            columns: ["conta_bancaria_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_bancos_saldo"
            referencedColumns: ["id"]
          },
        ]
      }
      vw_workbook_compras_fornecedor: {
        Row: {
          competencia: string | null
          fornecedor_id: string | null
          fornecedor_nome: string | null
          gasto_total: number | null
          lead_time_medio_dias: number | null
          qtd_pedidos: number | null
        }
        Relationships: [
          {
            foreignKeyName: "pedidos_compra_fornecedor_id_fkey"
            columns: ["fornecedor_id"]
            isOneToOne: false
            referencedRelation: "fornecedores"
            referencedColumns: ["id"]
          },
        ]
      }
      vw_workbook_confronto_receita_caixa: {
        Row: {
          competencia: string | null
          pct_realizacao: number | null
          receita_prevista: number | null
          receita_realizada: number | null
        }
        Relationships: []
      }
      vw_workbook_despesa_mensal: {
        Row: {
          competencia: string | null
          quantidade: number | null
          total_despesa: number | null
          total_pago: number | null
        }
        Relationships: []
      }
      vw_workbook_dre_mensal: {
        Row: {
          competencia: string | null
          deducoes: number | null
          despesa_operacional: number | null
          ebitda: number | null
          fopag: number | null
          receita_bruta: number | null
          receita_liquida: number | null
        }
        Relationships: []
      }
      vw_workbook_estoque: {
        Row: {
          custo_unitario: number | null
          grupo_descricao: string | null
          grupo_id: string | null
          nome: string | null
          produto_id: string | null
          quantidade: number | null
          sku: string | null
          valor_total: number | null
        }
        Relationships: [
          {
            foreignKeyName: "produtos_grupo_id_fkey"
            columns: ["grupo_id"]
            isOneToOne: false
            referencedRelation: "grupos_produto"
            referencedColumns: ["id"]
          },
        ]
      }
      vw_workbook_estoque_critico: {
        Row: {
          codigo: string | null
          deficit: number | null
          estoque_atual: number | null
          estoque_minimo: number | null
          grupo_nome: string | null
          nome: string | null
          preco_custo: number | null
          produto_id: string | null
          valor_reposicao: number | null
        }
        Relationships: []
      }
      vw_workbook_estoque_giro: {
        Row: {
          cobertura_dias: number | null
          codigo: string | null
          estoque_atual: number | null
          giro_90d: number | null
          grupo_nome: string | null
          nome: string | null
          produto_id: string | null
          saidas_90d: number | null
          valor_estoque: number | null
        }
        Relationships: []
      }
      vw_workbook_estoque_posicao: {
        Row: {
          custo_unitario: number | null
          grupo_id: string | null
          grupo_nome: string | null
          nome: string | null
          produto_id: string | null
          quantidade: number | null
          sku: string | null
          valor_total: number | null
        }
        Relationships: [
          {
            foreignKeyName: "produtos_grupo_id_fkey"
            columns: ["grupo_id"]
            isOneToOne: false
            referencedRelation: "grupos_produto"
            referencedColumns: ["id"]
          },
        ]
      }
      vw_workbook_faturamento_mensal: {
        Row: {
          competencia: string | null
          quantidade_nfs: number | null
          total_faturado: number | null
        }
        Relationships: []
      }
      vw_workbook_fiscal_resumo: {
        Row: {
          cofins: number | null
          competencia: string | null
          icms: number | null
          ipi: number | null
          pis: number | null
          qtd_canceladas: number | null
          qtd_confirmadas: number | null
          qtd_rascunho: number | null
          tipo: string | null
          valor_confirmado: number | null
        }
        Relationships: []
      }
      vw_workbook_fluxo_caixa: {
        Row: {
          competencia: string | null
          conta_bancaria_id: string | null
          conta_descricao: string | null
          qtd_movimentos: number | null
          tipo: string | null
          total_valor: number | null
        }
        Relationships: [
          {
            foreignKeyName: "caixa_movimentos_conta_bancaria_id_fkey"
            columns: ["conta_bancaria_id"]
            isOneToOne: false
            referencedRelation: "contas_bancarias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "caixa_movimentos_conta_bancaria_id_fkey"
            columns: ["conta_bancaria_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_bancos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "caixa_movimentos_conta_bancaria_id_fkey"
            columns: ["conta_bancaria_id"]
            isOneToOne: false
            referencedRelation: "vw_workbook_bancos_saldo"
            referencedColumns: ["id"]
          },
        ]
      }
      vw_workbook_fopag: {
        Row: {
          cargo: string | null
          competencia: string | null
          departamento: string | null
          descontos: number | null
          funcionario_id: string | null
          funcionario_nome: string | null
          id: string | null
          proventos: number | null
          salario_base: number | null
          status: string | null
          valor_liquido: number | null
        }
        Relationships: [
          {
            foreignKeyName: "folha_pagamento_funcionario_id_fkey"
            columns: ["funcionario_id"]
            isOneToOne: false
            referencedRelation: "funcionarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "folha_pagamento_funcionario_id_fkey"
            columns: ["funcionario_id"]
            isOneToOne: false
            referencedRelation: "funcionarios_basico"
            referencedColumns: ["id"]
          },
        ]
      }
      vw_workbook_logistica_resumo: {
        Row: {
          competencia: string | null
          devolucoes: number | null
          entregues_atraso: number | null
          entregues_no_prazo: number | null
          frete_total: number | null
          qtd_remessas: number | null
        }
        Relationships: []
      }
      vw_workbook_orcamentos_funil: {
        Row: {
          abertos: number | null
          aprovados: number | null
          competencia: string | null
          perdidos: number | null
          total: number | null
          valor_aprovado: number | null
          valor_total: number | null
        }
        Relationships: []
      }
      vw_workbook_receita_mensal: {
        Row: {
          competencia: string | null
          quantidade: number | null
          total_recebido: number | null
          total_receita: number | null
        }
        Relationships: []
      }
      vw_workbook_resultado_financeiro: {
        Row: {
          competencia: string | null
          tipo: string | null
          valor_realizado: number | null
          valor_total: number | null
        }
        Relationships: []
      }
      vw_workbook_vendas_cliente_abc: {
        Row: {
          cliente_id: string | null
          cliente_nome: string | null
          curva_abc: string | null
          faturamento: number | null
          participacao: number | null
          participacao_acum: number | null
          qtd_nfs: number | null
        }
        Relationships: [
          {
            foreignKeyName: "notas_fiscais_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
        ]
      }
      vw_workbook_vendas_regiao: {
        Row: {
          competencia: string | null
          faturamento: number | null
          qtd_nfs: number | null
          uf: string | null
        }
        Relationships: []
      }
      vw_workbook_vendas_vendedor: {
        Row: {
          competencia: string | null
          faturamento: number | null
          qtd_pedidos: number | null
          ticket_medio: number | null
          vendedor_id: string | null
          vendedor_nome: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ordens_venda_vendedor_id_fkey"
            columns: ["vendedor_id"]
            isOneToOne: false
            referencedRelation: "funcionarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ordens_venda_vendedor_id_fkey"
            columns: ["vendedor_id"]
            isOneToOne: false
            referencedRelation: "funcionarios_basico"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      _apr_categoria_despesa: {
        Args: {
          p_cartao_fatura: string
          p_cc_codigo: string
          p_cc_descricao: string
          p_origem_tabela: string
          p_origem_tipo: string
        }
        Returns: string
      }
      _apr_grupo_cliente: {
        Args: { p_cliente: string; p_doc: string }
        Returns: string
      }
      _set_vault_secret: {
        Args: { p_name: string; p_secret: string }
        Returns: string
      }
      _wb_abertos_mes: {
        Args: { p_emp: string; p_fim: string; p_tipo: string }
        Returns: Json
      }
      _wb_aging: {
        Args: { p_emp: string; p_fim: string; p_tipo: string }
        Returns: Json
      }
      _wb_caixa: {
        Args: {
          p_emp: string
          p_fim: string
          p_incluir_disponivel?: boolean
          p_ini: string
          p_tipo: string
        }
        Returns: number
      }
      _wb_carteira: {
        Args: { p_competencia: string; p_emp: string }
        Returns: Json
      }
      _wb_estoque: { Args: { p_emp: string; p_fim: string }; Returns: Json }
      _wb_rendimentos: {
        Args: { p_emp: string; p_fim: string; p_ini: string }
        Returns: number
      }
      acao_cliente_orcamento: {
        Args: { p_acao: string; p_comentario?: string; p_token: string }
        Returns: Json
      }
      ajustar_estoque_manual: {
        Args: {
          p_categoria_ajuste?: string
          p_motivo?: string
          p_motivo_estruturado?: string
          p_produto_id: string
          p_quantidade: number
          p_tipo: string
        }
        Returns: string
      }
      anonimizar_titular: {
        Args: { _id: string; _motivo?: string; _tipo: string }
        Returns: Json
      }
      aplicar_matriz_fiscal: {
        Args: {
          p_produto_id: string
          p_tipo_operacao?: string
          p_uf_destino: string
        }
        Returns: Json
      }
      aplicar_rateio_cte: { Args: { p_cte_id: string }; Returns: number }
      apresentacao_fechamento_dados: {
        Args: { p_competencia: string }
        Returns: Json
      }
      aprovar_cotacao_compra: { Args: { p_id: string }; Returns: Json }
      aprovar_orcamento: { Args: { p_id: string }; Returns: Json }
      aprovar_pedido: { Args: { p_pedido_id: string }; Returns: Json }
      aprovar_retirada_socio: {
        Args: { p_retirada_id: string }
        Returns: undefined
      }
      atualizar_financeiro_nota: {
        Args: {
          p_condicao_pagamento: string
          p_forma_pagamento: string
          p_nota_id: string
          p_parcelas?: Json
        }
        Returns: {
          lancamento_id: string
          parcela: number
        }[]
      }
      atualizar_pedido_orcamento: {
        Args: {
          p_anexo_path?: string
          p_data_pedido?: string
          p_id: string
          p_pedido_cliente?: string
          p_previsao_despacho?: string
        }
        Returns: Json
      }
      backfill_nfe_distribuicao_destinatario: { Args: never; Returns: number }
      baixar_fatura_cartao: {
        Args: {
          p_conta_bancaria_id: string
          p_data_baixa?: string
          p_fatura_id: string
          p_forma_pagamento?: string
          p_observacoes?: string
        }
        Returns: Json
      }
      buscar_municipio_ibge: {
        Args: { p_nome: string; p_uf: string }
        Returns: {
          codigo_ibge: string
          nome: string
          uf: string
        }[]
      }
      buscar_nfe_portal: {
        Args: { p_filtros?: Json; p_limit?: number; p_offset?: number }
        Returns: Json
      }
      calcular_dv_chave_nfe: { Args: { p_chave43: string }; Returns: string }
      can_edit_financeiro_avancado: {
        Args: { _user_id: string }
        Returns: boolean
      }
      cancelar_cotacao_compra: {
        Args: { p_id: string; p_motivo?: string }
        Returns: Json
      }
      cancelar_nota_fiscal: {
        Args: { p_motivo: string; p_nf_id: string }
        Returns: undefined
      }
      cancelar_nota_fiscal_sefaz: {
        Args: { p_motivo: string; p_nf_id: string; p_protocolo: string }
        Returns: undefined
      }
      cancelar_orcamento: {
        Args: { p_id: string; p_motivo?: string }
        Returns: Json
      }
      cancelar_pedido_compra: {
        Args: { p_id: string; p_motivo: string }
        Returns: Json
      }
      cancelar_pedido_venda: {
        Args: { p_id: string; p_motivo?: string }
        Returns: Json
      }
      cancelar_remessa: {
        Args: { p_motivo?: string; p_remessa_id: string }
        Returns: undefined
      }
      cancelar_retirada_socio: {
        Args: { p_motivo: string; p_retirada_id: string }
        Returns: undefined
      }
      carga_inicial_conciliacao: {
        Args: { p_force?: boolean; p_lote_id: string }
        Returns: Json
      }
      carga_inicial_processar_extras: {
        Args: { p_lote_id: string }
        Returns: Json
      }
      cartao_dashboard_kpis: {
        Args: {
          p_cartao_id?: string
          p_periodo_fim?: string
          p_periodo_inicio?: string
        }
        Returns: Json
      }
      cartao_fatura_para_data: {
        Args: { p_cartao_id: string; p_data: string }
        Returns: string
      }
      cartao_importacao_desfazer: { Args: { p_lote: string }; Returns: Json }
      cartao_importacao_registrar_lote: {
        Args: {
          p_faturas_atualizadas: string[]
          p_faturas_criadas: string[]
          p_resumo: Json
          p_vinculos: Json
        }
        Returns: string
      }
      cartao_importar_fatura: {
        Args: {
          p_cartao_id: string
          p_competencia: string
          p_data_fechamento: string
          p_data_vencimento: string
          p_empresa_id: string
          p_linhas: Json
          p_origem: string
          p_valor_total: number
        }
        Returns: Json
      }
      conciliacao_aplicar_baixa: {
        Args: { p_match_id: string }
        Returns: string
      }
      conciliacao_auto_aprovar: {
        Args: { p_extrato_id: string }
        Returns: {
          baixas_aplicadas: number
          falhas: number
          matches_aprovados: number
        }[]
      }
      conciliacao_dashboard_kpis: {
        Args: {
          p_empresa_id: string
          p_periodo_fim?: string
          p_periodo_inicio?: string
        }
        Returns: Json
      }
      conciliacao_decidir_match: {
        Args: { p_decisao: string; p_match_id: string; p_motivo?: string }
        Returns: {
          aprovado_em: string | null
          aprovado_por: string | null
          baixa_id: string | null
          created_at: string
          empresa_id: string
          extrato_linha_id: string
          id: string
          lancamento_id: string
          match_tipo: string
          motivos: Json
          observacao: string | null
          operation_id: string
          regra_id: string | null
          rejeitado_em: string | null
          rejeitado_por: string | null
          score: number
          status: string
          sugerido_por: string | null
          updated_at: string
        }
        SetofOptions: {
          from: "*"
          to: "conciliacao_matches"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      conciliacao_sugerir_matches: {
        Args: {
          p_extrato_id: string
          p_min_score?: number
          p_tolerancia_dias?: number
        }
        Returns: {
          linhas_processadas: number
          sugestoes_criadas: number
        }[]
      }
      conciliacao_sugerir_matches_agrupados: {
        Args: {
          p_extrato_id: string
          p_min_score?: number
          p_tolerancia_dias?: number
        }
        Returns: {
          linhas_processadas: number
          sugestoes_criadas: number
        }[]
      }
      confirmar_cte: { Args: { p_nota_id: string }; Returns: string }
      confirmar_nfse: { Args: { p_nota_id: string }; Returns: string }
      confirmar_nota_fiscal: { Args: { p_nf_id: string }; Returns: undefined }
      consolidar_lote_cadastros: { Args: { p_lote_id: string }; Returns: Json }
      consolidar_lote_enriquecimento: {
        Args: { p_lote_id: string }
        Returns: Json
      }
      consolidar_lote_estoque: { Args: { p_lote_id: string }; Returns: Json }
      consolidar_lote_faturamento: {
        Args: { p_lote_id: string }
        Returns: Json
      }
      consolidar_lote_financeiro: { Args: { p_lote_id: string }; Returns: Json }
      consolidar_produto: {
        Args: { p_destino: string; p_origem: string }
        Returns: undefined
      }
      conta_nf_entrada: { Args: { p_nf_id: string }; Returns: string }
      conta_nf_entrada_inferida: { Args: { p_nf_id: string }; Returns: string }
      converter_orcamento_em_ov: {
        Args: {
          p_data_po?: string
          p_forcar?: boolean
          p_orcamento_id: string
          p_po_number?: string
        }
        Returns: Json
      }
      count_estoque_baixo: { Args: never; Returns: number }
      criar_apuracao_societaria: {
        Args: { p_competencia: string; p_lucro_base?: number }
        Returns: string
      }
      criar_chamado_suporte: {
        Args: {
          p_abrangencia: Database["public"]["Enums"]["suporte_abrangencia"]
          p_descricao: string
          p_diagnostico?: Json
          p_frequencia: Database["public"]["Enums"]["suporte_frequencia"]
          p_impacto: Database["public"]["Enums"]["suporte_impacto"]
          p_registro_relacionado_id?: string
          p_registro_relacionado_tipo?: string
          p_resumo: string
          p_rota: string
          p_tipo: Database["public"]["Enums"]["suporte_tipo"]
        }
        Returns: {
          id: string
          numero: string
        }[]
      }
      criar_pedido_direto: {
        Args: {
          p_canal: string
          p_cliente_id: string
          p_data_pedido?: string
          p_frete_valor?: number
          p_itens: Json
          p_observacoes?: string
          p_pedido_cliente?: string
          p_previsao_despacho?: string
        }
        Returns: Json
      }
      criar_revisao_orcamento: {
        Args: { p_orcamento_id: string }
        Returns: string
      }
      current_empresa_id: { Args: never; Returns: string }
      delete_email: {
        Args: { message_id: number; queue_name: string }
        Returns: boolean
      }
      desvincular_nf_orcamento: {
        Args: { p_nf_id: string; p_orcamento_id: string }
        Returns: Json
      }
      detectar_divergencia_preco_compra: {
        Args: { p_janela?: number; p_limite_desvio?: number }
        Returns: {
          compra_id: string
          compra_item_id: string
          data_compra: string
          desvio_percentual: number
          fornecedor_id: string
          mediana: number
          produto_id: string
          valor_unitario: number
        }[]
      }
      detectar_gasto_fora_padrao: {
        Args: { p_dias?: number; p_z?: number }
        Returns: {
          conta_contabil_id: string
          data_vencimento: string
          descricao: string
          desvio: number
          fornecedor_id: string
          lancamento_id: string
          media: number
          valor: number
          z_score: number
        }[]
      }
      detectar_nf_duplicada: {
        Args: never
        Returns: {
          chave_acesso: string
          data_emissao_max: string
          data_emissao_min: string
          fornecedor_id: string
          motivo: string
          nota_ids: string[]
          numero: string
          quantidade: number
          serie: string
          valor_total: number
        }[]
      }
      duplicar_orcamento: { Args: { p_orcamento_id: string }; Returns: Json }
      editar_baixa_admin: {
        Args: { p_baixa_id: string; p_motivo: string; p_payload: Json }
        Returns: Json
      }
      editar_lancamento_financeiro_admin: {
        Args: { p_id: string; p_motivo: string; p_payload: Json }
        Returns: Json
      }
      editar_parcela_nf_admin: {
        Args: { p_lancamento_id: string; p_motivo: string; p_payload: Json }
        Returns: Json
      }
      email_queue_metrics: {
        Args: never
        Returns: {
          oldest_msg_age_seconds: number
          queue_name: string
          total_messages: number
        }[]
      }
      encerrar_saldo_orcamento: {
        Args: { p_id: string; p_motivo: string }
        Returns: Json
      }
      enqueue_email: {
        Args: { payload: Json; queue_name: string }
        Returns: number
      }
      enviar_cotacao_aprovacao: { Args: { p_id: string }; Returns: Json }
      enviar_orcamento_aprovacao: { Args: { p_id: string }; Returns: Json }
      estornar_baixa_financeira: {
        Args: { p_baixa_id: string; p_motivo?: string }
        Returns: undefined
      }
      estornar_nota_fiscal: {
        Args: { p_motivo?: string; p_nf_id: string }
        Returns: undefined
      }
      estornar_recebimento_compra: {
        Args: { p_compra_id: string; p_motivo?: string }
        Returns: Json
      }
      excluir_nfe_distribuicao_alheias: { Args: never; Returns: number }
      executar_migracao_produtos: { Args: { p_fase?: string }; Returns: Json }
      existe_secret_vault: { Args: { p_name: string }; Returns: boolean }
      expedir_remessa: {
        Args: { p_data_expedicao?: string; p_remessa_id: string }
        Returns: undefined
      }
      expirar_orcamentos_vencidos: { Args: never; Returns: number }
      exportar_dados_titular: {
        Args: { _id: string; _tipo: string }
        Returns: Json
      }
      fechar_apuracao_societaria: {
        Args: { p_apuracao_id: string }
        Returns: undefined
      }
      financeiro_backfill_importadas_pos_uso: {
        Args: { p_data_corte?: string }
        Returns: {
          out_lancamentos: number
          out_nota_id: string
          out_numero: string
        }[]
      }
      financeiro_cancelar_lancamento: {
        Args: { p_id: string; p_motivo: string }
        Returns: undefined
      }
      financeiro_conciliar_baixa: {
        Args: {
          p_baixa_id: string
          p_extrato_referencia?: string
          p_status: string
        }
        Returns: undefined
      }
      financeiro_conciliar_lote: {
        Args: {
          p_conta_bancaria_id: string
          p_data_conciliacao: string
          p_observacoes?: string
          p_pares: Json
        }
        Returns: string
      }
      financeiro_gerar_titulos_de_nota_importada: {
        Args: { p_nota_id: string }
        Returns: number
      }
      financeiro_processar_baixa_lote:
        | { Args: { p_items: Json }; Returns: Json }
        | {
            Args: {
              p_baixa_date: string
              p_conta_bancaria_id: string
              p_forma_pagamento: string
              p_selected_ids: string[]
              p_tipo_baixa: string
              p_total_baixa: number
              p_valor_pago_baixa: number
            }
            Returns: undefined
          }
      financeiro_processar_estorno: {
        Args: { p_lancamento_id: string; p_motivo?: string }
        Returns: Json
      }
      financeiro_status_efetivo: {
        Args: { p_dv: string; p_ref: string; p_status: string }
        Returns: string
      }
      gerar_chave_acesso_nfe: { Args: { p_nf_id: string }; Returns: string }
      gerar_devolucao_nota_fiscal: {
        Args: { p_itens?: Json; p_nf_origem_id: string }
        Returns: string
      }
      gerar_fatura_cartao: {
        Args: { p_cartao_id: string; p_competencia: string }
        Returns: Json
      }
      gerar_financeiro_folha:
        | {
            Args: { p_competencia: string; p_data_vencimento: string }
            Returns: number
          }
        | { Args: { p_folha_id: string }; Returns: Json }
      gerar_financeiro_nfe_entrada: {
        Args: {
          p_cartao_id?: string
          p_duplicatas: Json
          p_forma_pagamento?: string
          p_nota_id: string
        }
        Returns: {
          fatura_id: string
          lancamento_id: string
          parcela: number
        }[]
      }
      gerar_financeiro_nfe_saida: {
        Args: {
          p_duplicatas: Json
          p_forma_pagamento?: string
          p_nota_id: string
        }
        Returns: {
          lancamento_id: string
          parcela: number
        }[]
      }
      gerar_financeiro_retirada: {
        Args: {
          p_conta_bancaria_id?: string
          p_data_vencimento: string
          p_retirada_id: string
        }
        Returns: string
      }
      gerar_lancamento_recorrencia_agora: {
        Args: { p_recorrencia_id: string }
        Returns: string
      }
      gerar_lancamentos_recorrentes: {
        Args: never
        Returns: {
          ciclo: number
          lancamento_id: string
          recorrencia_id: string
        }[]
      }
      gerar_nf_de_pedido: { Args: { p_pedido_id: string }; Returns: Json }
      gerar_numero_suporte: { Args: never; Returns: string }
      gerar_parcelas_financeiras: {
        Args: {
          p_base: Json
          p_intervalo_dias?: number
          p_num_parcelas: number
        }
        Returns: string
      }
      gerar_pedido_compra: {
        Args: { p_cotacao_id: string; p_observacoes?: string }
        Returns: Json
      }
      get_dre_periodo: {
        Args: { p_data_fim?: string; p_data_inicio?: string; p_modo?: string }
        Returns: {
          linha: string
          ordem: number
          tipo: string
          valor: number
        }[]
      }
      get_orcamento_publico: { Args: { p_token: string }; Returns: Json }
      get_recebimento_status_efetivo: {
        Args: {
          p_previsao: string
          p_status: string
          p_tem_divergencia: boolean
        }
        Returns: string
      }
      get_secret_gateway_key: { Args: never; Returns: string }
      get_secret_sefaz_password: { Args: never; Returns: string }
      get_secret_smtp_password: { Args: never; Returns: string }
      get_secret_vault_by_name: { Args: { p_name: string }; Returns: string }
      global_search: {
        Args: { max_per_category?: number; search_term: string }
        Returns: {
          category: string
          entity_id: string
          subtitle: string
          title: string
        }[]
      }
      hard_delete_record: {
        Args: { p_id: string; p_table: string }
        Returns: undefined
      }
      has_fiscal_permission: { Args: { _action: string }; Returns: boolean }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      importacao_garantir_pessoa: {
        Args: { p_codigo_legado: string; p_nome?: string; p_tipo: string }
        Returns: string
      }
      importar_nfe_distribuicao_como_entrada: {
        Args: { p_id: string }
        Returns: string
      }
      importar_nfe_entrada: {
        Args: { p_empresa_id?: string; p_payload: Json }
        Returns: Json
      }
      inicializar_seq_sku_grupo: {
        Args: { _grupo_id: string }
        Returns: undefined
      }
      inutilizar_nota_fiscal: {
        Args: { p_motivo: string; p_nf_id: string; p_protocolo: string }
        Returns: undefined
      }
      kpi_clientes_qualidade: {
        Args: never
        Returns: {
          com_grupo: number
          incompletos: number
          sem_contato: number
          sem_email: number
          sem_grupo: number
          sem_prazo: number
          sem_telefone: number
          total_ativos: number
        }[]
      }
      kpi_fornecedores_qualidade: {
        Args: never
        Returns: {
          incompletos: number
          sem_contato: number
          total_ativos: number
        }[]
      }
      kpis_financeiro: {
        Args: {
          p_bancos?: string[]
          p_cartoes?: string[]
          p_date_from?: string
          p_date_to?: string
          p_formas?: string[]
          p_origens?: string[]
          p_search?: string
          p_status?: string[]
          p_tipos?: string[]
        }
        Returns: Json
      }
      kpis_fiscal: {
        Args: {
          p_clientes?: string[]
          p_date_from?: string
          p_date_to?: string
          p_fornecedores?: string[]
          p_modelos?: string[]
          p_search?: string
          p_status?: string[]
          p_tipos?: string[]
        }
        Returns: Json
      }
      ler_secret_vault: { Args: { p_name: string }; Returns: string }
      limpar_dados_migracao: { Args: { p_confirmar?: boolean }; Returns: Json }
      list_public_schema: {
        Args: never
        Returns: {
          column_default: string
          column_name: string
          data_type: string
          is_nullable: string
          ordinal_position: number
          table_name: string
        }[]
      }
      listar_cte_referencias: { Args: { p_cte_id: string }; Returns: Json }
      listar_financeiro_lancamentos_ids: {
        Args: {
          p_ascending?: boolean
          p_bancos?: string[]
          p_cartoes?: string[]
          p_date_from?: string
          p_date_to?: string
          p_formas?: string[]
          p_limit?: number
          p_offset?: number
          p_order_by?: string
          p_origens?: string[]
          p_search?: string
          p_status?: string[]
          p_tipos?: string[]
        }
        Returns: Json
      }
      listar_nfse_retencoes: { Args: { p_nota_id: string }; Returns: Json }
      listar_notas_fiscais_ids: {
        Args: {
          p_ascending?: boolean
          p_clientes?: string[]
          p_date_from?: string
          p_date_to?: string
          p_fornecedores?: string[]
          p_limit?: number
          p_modelos?: string[]
          p_offset?: number
          p_order_by?: string
          p_origens?: string[]
          p_search?: string
          p_status?: string[]
          p_status_sefaz?: string[]
          p_tipos?: string[]
        }
        Returns: Json
      }
      log_self_update_audit: {
        Args: {
          p_alteracao: Json
          p_entidade: string
          p_entidade_id: string
          p_motivo?: string
          p_tipo_acao: string
        }
        Returns: string
      }
      marcar_dup_como_mantido: {
        Args: { p_audit_id: string; p_motivo: string }
        Returns: undefined
      }
      marcar_lancamentos_vencidos: { Args: never; Returns: number }
      marcar_remessa_em_transito: {
        Args: { p_remessa_id: string }
        Returns: undefined
      }
      marcar_remessa_entregue: {
        Args: { p_remessa_id: string }
        Returns: undefined
      }
      merge_lote_conciliacao: { Args: { p_lote_id: string }; Returns: Json }
      move_to_dlq: {
        Args: {
          dlq_name: string
          message_id: number
          payload: Json
          source_queue: string
        }
        Returns: number
      }
      nfe_emissao_pendente_concluir: {
        Args: {
          p_erro?: string
          p_id: string
          p_protocolo?: string
          p_sucesso: boolean
        }
        Returns: undefined
      }
      nfe_emissao_pendente_listar_proximo_lote: {
        Args: { p_limit?: number }
        Returns: {
          created_at: string
          created_by: string | null
          id: string
          max_tentativas: number
          nota_fiscal_id: string
          payload: Json
          protocolo: string | null
          proxima_tentativa: string
          status: string
          tentativas: number
          ultimo_erro: string | null
          updated_at: string
        }[]
        SetofOptions: {
          from: "*"
          to: "nfe_emissao_pendente"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      normalizar_descricao: { Args: { p: string }; Returns: string }
      normalizar_pedido: { Args: { p: string }; Returns: string }
      normalize_text_match: { Args: { p_input: string }; Returns: string }
      obter_diagnostico_suporte: {
        Args: { p_chamado_id: string }
        Returns: {
          ambiente: string
          conectividade: string
          contexto_tela: Json
          erro_codigo: string
          erro_correlation_id: string
          erro_http_status: number
          erro_mensagem_amigavel: string
          erro_operacao: string
          erro_stack_trace: string
          erros_recentes: Json
          idioma: string
          navegador: string
          requisicoes_rede: Json
          sistema_operacional: string
          url_relativa: string
          versao_build: string
          viewport: string
        }[]
      }
      peek_proximo_numero_orcamento: { Args: never; Returns: string }
      posicao_estoque_em_data: {
        Args: { p_data: string }
        Returns: {
          produto_id: string
          saldo: number
        }[]
      }
      processar_nfe_distribuicao: {
        Args: {
          p_data_vencimento: string
          p_descricao?: string
          p_fornecedor_id: string
          p_nfe_id: string
        }
        Returns: Json
      }
      produtos_estoque_summary: {
        Args: never
        Returns: {
          abaixo_minimo: number
          criticos: number
          zerados: number
        }[]
      }
      proximo_codigo_interno: { Args: { _tipo: string }; Returns: string }
      proximo_numero_cotacao_compra: { Args: never; Returns: string }
      proximo_numero_nf: { Args: never; Returns: string }
      proximo_numero_nfe: {
        Args: { p_serie?: string }
        Returns: {
          numero: number
          serie: string
        }[]
      }
      proximo_numero_nota_fiscal: { Args: never; Returns: string }
      proximo_numero_orcamento: { Args: never; Returns: string }
      proximo_numero_ordem_venda: { Args: never; Returns: string }
      proximo_numero_pedido_compra: { Args: never; Returns: string }
      proximo_sku_grupo: { Args: { _grupo_id: string }; Returns: string }
      purge_dups_confirmado: { Args: { p_audit_id: string }; Returns: number }
      raiz_documento: { Args: { p: string }; Returns: string }
      reabrir_apuracao_societaria: {
        Args: { p_apuracao_id: string; p_motivo: string }
        Returns: undefined
      }
      read_email_batch: {
        Args: { batch_size: number; queue_name: string; vt: number }
        Returns: {
          message: Json
          msg_id: number
          read_ct: number
        }[]
      }
      recalcular_apuracao_societaria: {
        Args: { p_apuracao_id: string }
        Returns: undefined
      }
      recalcular_faturamento_orcamento: {
        Args: { p_orcamento_id: string }
        Returns: string
      }
      receber_compra: {
        Args: {
          p_data_recebimento: string
          p_itens: Json
          p_observacoes?: string
          p_pedido_id: string
        }
        Returns: Json
      }
      recorrencia_proxima_data: {
        Args: {
          p_atual: string
          p_dia_vencimento: number
          p_periodicidade: string
        }
        Returns: string
      }
      registrar_baixa_financeira: {
        Args: {
          p_abatimento?: number
          p_conta_bancaria_id: string
          p_data_baixa: string
          p_desconto?: number
          p_forma_pagamento: string
          p_grupo_baixa_id?: string
          p_juros?: number
          p_lancamento_id: string
          p_multa?: number
          p_observacoes?: string
          p_skip_caixa?: boolean
          p_valor_pago: number
        }
        Returns: string
      }
      registrar_baixa_lote_financeira: {
        Args: {
          p_conta_bancaria_id: string
          p_data_baixa: string
          p_forma_pagamento: string
          p_items: Json
          p_observacoes?: string
        }
        Returns: Json
      }
      registrar_comentario_suporte: {
        Args: {
          p_chamado_id: string
          p_mensagem: string
          p_visibilidade?: string
        }
        Returns: string
      }
      registrar_pedido_orcamento: {
        Args: {
          p_anexo_path?: string
          p_data_pedido?: string
          p_id: string
          p_pedido_cliente?: string
          p_previsao_despacho?: string
        }
        Returns: Json
      }
      registrar_recebimento_compra: {
        Args: {
          p_compra_id?: string
          p_data_recebimento: string
          p_itens: Json
          p_nota_fiscal_id?: string
          p_observacoes?: string
          p_pedido_compra_id: string
        }
        Returns: string
      }
      registrar_rendimentos_mes: {
        Args: { p_competencia: string; p_valor: number }
        Returns: number
      }
      registrar_retorno_sefaz: {
        Args: {
          p_ambiente?: string
          p_chave_acesso?: string
          p_motivo?: string
          p_nf_id: string
          p_payload_resumido?: Json
          p_protocolo?: string
          p_status_sefaz: string
          p_xml_retorno?: string
        }
        Returns: undefined
      }
      rejeitar_cotacao_compra: {
        Args: { p_id: string; p_motivo: string }
        Returns: Json
      }
      rejeitar_pedido: {
        Args: { p_motivo: string; p_pedido_id: string }
        Returns: Json
      }
      relatorio_migracao_faturamento: {
        Args: { p_lote_id: string }
        Returns: Json
      }
      remap_produto_fk: {
        Args: { p_destino: string; p_origem: string }
        Returns: undefined
      }
      remover_secret_vault: { Args: { p_name: string }; Returns: boolean }
      replace_cotacao_compra_itens: {
        Args: { p_cotacao_id: string; p_itens: Json }
        Returns: undefined
      }
      replace_pedido_compra_itens: {
        Args: { p_itens: Json; p_pedido_id: string }
        Returns: Json
      }
      reprocessar_cte_referencias_por_chave: {
        Args: { p_chave: string }
        Returns: number
      }
      restaurar_migracao_produtos: {
        Args: { p_execucao: string }
        Returns: Json
      }
      rpc_sync_fatura_status: {
        Args: { p_fatura_id: string }
        Returns: undefined
      }
      salvar_documento_fiscal_completo: {
        Args: { p_itens: Json; p_nf_id: string; p_payload: Json }
        Returns: string
      }
      salvar_metadados_documento_fiscal: {
        Args: { p_nf_id: string; p_payload: Json }
        Returns: undefined
      }
      salvar_nota_fiscal: {
        Args: { p_itens: Json; p_nf_id: string; p_payload: Json }
        Returns: string
      }
      salvar_orcamento: {
        Args: { p_id: string; p_itens: Json; p_payload: Json }
        Returns: string
      }
      salvar_pedido_operacional: {
        Args: { p_id: string; p_patch: Json }
        Returns: string
      }
      salvar_secret_vault: {
        Args: { p_name: string; p_secret: string }
        Returns: string
      }
      save_produto_composicao: {
        Args: { p_itens: Json; p_payload?: Json; p_produto_pai_id: string }
        Returns: undefined
      }
      save_produto_fornecedores: {
        Args: { p_itens: Json; p_produto_id: string }
        Returns: undefined
      }
      save_user_profile: {
        Args: { p_cargo: string; p_nome: string }
        Returns: {
          ativo: boolean
          avatar_url: string | null
          cargo: string | null
          created_at: string
          email: string | null
          id: string
          nome: string | null
          status: string
          updated_at: string
        }
        SetofOptions: {
          from: "*"
          to: "profiles"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      scan_dups_lancamentos: {
        Args: never
        Returns: {
          claros: number
          grupos_inseridos: number
          revisao_manual: number
        }[]
      }
      sefaz_consulta_pode_disparar: {
        Args: {
          p_action: string
          p_cnpj: string
          p_janela_seg?: number
          p_max?: number
        }
        Returns: boolean
      }
      set_principal_endereco: {
        Args: { p_cliente_id: string; p_endereco_id: string }
        Returns: undefined
      }
      set_secret_gateway_key: { Args: { p_secret: string }; Returns: string }
      set_secret_sefaz_password: {
        Args: { p_password: string }
        Returns: string
      }
      set_secret_smtp_password: {
        Args: { p_password: string }
        Returns: string
      }
      show_limit: { Args: never; Returns: number }
      show_trgm: { Args: { "": string }; Returns: string[] }
      sidebar_alerts_kpis: {
        Args: never
        Returns: {
          estoque_baixo: number
          financeiro_vencer: number
          financeiro_vencidos: number
          nf_rejeitadas: number
          nfe_entrada_pendentes: number
          nfe_sem_manifestacao: number
          notas_sem_forma_pagamento: number
          orcamentos_pendentes: number
          pedidos_compra_pendentes: number
        }[]
      }
      sincronizar_cte_nfe_referencias: {
        Args: { p_cte_id: string }
        Returns: number
      }
      social_alertas_periodo: {
        Args: { _data_fim: string; _data_inicio: string }
        Returns: {
          conta_id: string | null
          data_cadastro: string
          data_referencia: string | null
          descricao: string | null
          id: string
          resolvido: boolean
          severidade: string
          tipo_alerta: string
          titulo: string
        }[]
        SetofOptions: {
          from: "*"
          to: "social_alertas"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      social_dashboard_consolidado: {
        Args: { _data_fim: string; _data_inicio: string }
        Returns: Json
      }
      social_metricas_periodo: {
        Args: { _conta_id: string; _data_fim: string; _data_inicio: string }
        Returns: {
          alcance: number | null
          cliques_link: number
          conta_id: string
          created_at: string
          data_referencia: string
          engajamento: number | null
          engajamento_total: number
          id: string
          impressoes: number | null
          observacoes: string | null
          publicacoes: number | null
          quantidade_posts_periodo: number
          seguidores: number | null
          seguidores_novos: number
          seguidores_total: number
          seguindo: number | null
          taxa_engajamento: number
          visitas_perfil: number
        }[]
        SetofOptions: {
          from: "*"
          to: "social_metricas_snapshot"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      social_posts_filtrados: {
        Args: { _conta_id?: string; _data_fim: string; _data_inicio: string }
        Returns: {
          alcance: number
          campanha_id: string
          cliques: number
          comentarios: number
          compartilhamentos: number
          conta_id: string
          curtidas: number
          data_publicacao: string
          destaque: boolean
          engajamento_total: number
          id: string
          id_externo_post: string
          impressoes: number
          nome_conta: string
          plataforma: string
          salvamentos: number
          taxa_engajamento: number
          tipo_post: string
          titulo_legenda: string
          url_post: string
        }[]
      }
      social_sincronizar_manual: { Args: { _conta_id?: string }; Returns: Json }
      solicitar_aprovacao_pedido: {
        Args: { p_pedido_id: string }
        Returns: Json
      }
      sugerir_conciliacao_bancaria: {
        Args: { p_conta_id: string; p_extrato: Json }
        Returns: {
          extrato_id: string
          lancamento_id: string
          score: number
        }[]
      }
      sugerir_pedidos_nf: {
        Args: { p_nf_id: string }
        Returns: {
          faturamento_status: string
          motivo: string
          numero: string
          orcamento_id: string
          pedido_cliente: string
          referencia: string
          registrado: boolean
          status: string
          valor_total: number
          vinculado: boolean
        }[]
      }
      suporte_assumir_chamado: {
        Args: { p_chamado_id: string }
        Returns: undefined
      }
      suporte_atribuir_responsavel: {
        Args: { p_chamado_id: string; p_responsavel_id: string }
        Returns: undefined
      }
      suporte_cancelar_chamado: {
        Args: { p_chamado_id: string; p_motivo?: string }
        Returns: undefined
      }
      suporte_confirmar_resolucao: {
        Args: { p_chamado_id: string; p_confirmado: boolean }
        Returns: undefined
      }
      suporte_marcar_duplicado: {
        Args: { p_chamado_id: string; p_duplicado_de_id: string }
        Returns: undefined
      }
      suporte_resolver_chamado: {
        Args: {
          p_causa?: Database["public"]["Enums"]["suporte_causa"]
          p_chamado_id: string
          p_resumo_resolucao: string
        }
        Returns: undefined
      }
      suporte_triar_chamado: {
        Args: {
          p_chamado_id: string
          p_modulo?: string
          p_prioridade?: Database["public"]["Enums"]["suporte_prioridade"]
          p_status?: Database["public"]["Enums"]["suporte_status"]
          p_tipo?: Database["public"]["Enums"]["suporte_tipo"]
        }
        Returns: undefined
      }
      sync_fatura_status_from_lancamentos: {
        Args: { p_fatura_id: string }
        Returns: undefined
      }
      touch_cron_health: {
        Args: { p_error?: string; p_job: string; p_status: string }
        Returns: undefined
      }
      unaccent: { Args: { "": string }; Returns: string }
      vincular_nf_automatico: {
        Args: { p_nf_id: string; p_referencias?: string[] }
        Returns: Json
      }
      vincular_nf_orcamento: {
        Args: {
          p_nf_id: string
          p_orcamento_id: string
          p_origem?: string
          p_permitir_excedente?: boolean
          p_referencia?: string
        }
        Returns: Json
      }
      vincular_nf_pedido_compra: {
        Args: { p_nf_id: string; p_pedido_id: string }
        Returns: Json
      }
      vincular_orcamento_nf: {
        Args: { p_nf_id: string; p_orcamento_id: string }
        Returns: Json
      }
      vincular_produto_fornecedor: {
        Args: {
          p_fornecedor_legado: string
          p_fornecedor_nome: string
          p_preco_custo?: number
          p_produto_id: string
          p_referencia: string
          p_url: string
        }
        Returns: string
      }
      webhooks_create_endpoint: {
        Args: {
          p_descricao?: string
          p_eventos: string[]
          p_nome: string
          p_url: string
        }
        Returns: Json
      }
      webhooks_enqueue: {
        Args: { p_evento: string; p_payload: Json }
        Returns: undefined
      }
      webhooks_increment_counter: {
        Args: { p_endpoint_id: string; p_field: string }
        Returns: undefined
      }
      webhooks_metrics: { Args: never; Returns: Json }
      webhooks_queue_delete: { Args: { p_msg_id: number }; Returns: boolean }
      webhooks_queue_read: {
        Args: { p_qty?: number; p_vt?: number }
        Returns: {
          enqueued_at: string
          message: Json
          msg_id: number
          read_ct: number
          vt: string
        }[]
      }
      webhooks_replay_delivery: {
        Args: { p_delivery_id: string }
        Returns: Json
      }
      webhooks_rotate_secret: { Args: { p_endpoint_id: string }; Returns: Json }
      workbook_fechamento_dados: {
        Args: { p_competencia: string }
        Returns: Json
      }
    }
    Enums: {
      app_role:
        | "admin"
        | "user"
        | "viewer"
        | "vendedor"
        | "financeiro"
        | "estoquista"
        | "gestor_compras"
        | "operador_logistico"
      suporte_abrangencia: "so_eu" | "mais_pessoas" | "nao_sei"
      suporte_causa:
        | "bug_corrigido"
        | "configuracao"
        | "permissao"
        | "dado_inconsistente"
        | "uso_incorreto"
        | "duplicado"
        | "melhoria_implementada"
        | "nao_reproduzido"
        | "outro"
      suporte_decisao_sugestao:
        | "em_analise"
        | "planejada"
        | "nao_planejada"
        | "implementada"
      suporte_evento_tipo:
        | "abertura"
        | "comentario"
        | "status_alterado"
        | "prioridade_alterada"
        | "tipo_modulo_alterado"
        | "responsavel_alterado"
        | "anexo_adicionado"
        | "vinculo_dev"
        | "resolucao"
        | "reabertura"
        | "fechamento"
        | "cancelamento"
        | "duplicidade"
      suporte_frequencia:
        | "uma_vez"
        | "mais_de_uma_vez"
        | "sempre_que_tento"
        | "nao_sei"
      suporte_impacto:
        | "incomodo"
        | "atrapalha_trabalho"
        | "nao_consigo_concluir"
        | "indisponivel"
      suporte_prioridade: "critica" | "alta" | "normal" | "baixa"
      suporte_status:
        | "aberto"
        | "em_triagem"
        | "em_andamento"
        | "aguardando_usuario"
        | "resolvido"
        | "fechado"
        | "cancelado"
      suporte_tipo: "bug" | "problema_operacional" | "duvida" | "sugestao"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: [
        "admin",
        "user",
        "viewer",
        "vendedor",
        "financeiro",
        "estoquista",
        "gestor_compras",
        "operador_logistico",
      ],
      suporte_abrangencia: ["so_eu", "mais_pessoas", "nao_sei"],
      suporte_causa: [
        "bug_corrigido",
        "configuracao",
        "permissao",
        "dado_inconsistente",
        "uso_incorreto",
        "duplicado",
        "melhoria_implementada",
        "nao_reproduzido",
        "outro",
      ],
      suporte_decisao_sugestao: [
        "em_analise",
        "planejada",
        "nao_planejada",
        "implementada",
      ],
      suporte_evento_tipo: [
        "abertura",
        "comentario",
        "status_alterado",
        "prioridade_alterada",
        "tipo_modulo_alterado",
        "responsavel_alterado",
        "anexo_adicionado",
        "vinculo_dev",
        "resolucao",
        "reabertura",
        "fechamento",
        "cancelamento",
        "duplicidade",
      ],
      suporte_frequencia: [
        "uma_vez",
        "mais_de_uma_vez",
        "sempre_que_tento",
        "nao_sei",
      ],
      suporte_impacto: [
        "incomodo",
        "atrapalha_trabalho",
        "nao_consigo_concluir",
        "indisponivel",
      ],
      suporte_prioridade: ["critica", "alta", "normal", "baixa"],
      suporte_status: [
        "aberto",
        "em_triagem",
        "em_andamento",
        "aguardando_usuario",
        "resolvido",
        "fechado",
        "cancelado",
      ],
      suporte_tipo: ["bug", "problema_operacional", "duvida", "sugestao"],
    },
  },
} as const
