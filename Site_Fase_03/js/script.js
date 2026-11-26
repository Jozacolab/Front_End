/**
 * ==========================================================================
 * Josias Soares — Portfólio Profissional
 * JavaScript: Interatividade, Validação, Navegação e Modal
 * Preserva a arquitetura funcional da Fase 02
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    /* ==========================================================================
       1. CONTROLE DE TEMA E ACESSIBILIDADE
       ========================================================================== */

    // 1.1 Dark Mode
    const btnThemeToggle = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const themeText = document.getElementById('theme-text');

    const temaSalvo = localStorage.getItem('josias-portfolio-theme');
    if (temaSalvo === 'dark') {
        document.body.classList.add('dark-theme');
        atualizarIconeTema(true);
    }

    if (btnThemeToggle) {
        btnThemeToggle.addEventListener('click', () => {
            const isDark = document.body.classList.toggle('dark-theme');
            atualizarIconeTema(isDark);
            localStorage.setItem('josias-portfolio-theme', isDark ? 'dark' : 'light');
            exibirToast(isDark ? 'Modo Escuro ativado' : 'Modo Claro ativado', 'info');
        });
    }

    function atualizarIconeTema(isDark) {
        if (!themeIcon || !themeText) return;
        if (isDark) {
            themeIcon.textContent = '☀️';
            themeText.textContent = 'Modo Claro';
            btnThemeToggle.setAttribute('aria-label', 'Alternar para Modo Claro');
        } else {
            themeIcon.textContent = '🌙';
            themeText.textContent = 'Modo Escuro';
            btnThemeToggle.setAttribute('aria-label', 'Alternar para Modo Escuro');
        }
    }

    // 1.2 Ajuste de Tamanho da Fonte
    const btnFontDec = document.getElementById('font-decrease');
    const btnFontReset = document.getElementById('font-reset');
    const btnFontInc = document.getElementById('font-increase');

    const tamanhosFonte = ['0.875rem', '1rem', '1.15rem'];
    let indiceFonteAtual = 1;

    function aplicarTamanhoFonte(novoIndice) {
        indiceFonteAtual = novoIndice;
        document.documentElement.style.setProperty('--font-scale', tamanhosFonte[indiceFonteAtual]);
        [btnFontDec, btnFontReset, btnFontInc].forEach((btn, idx) => {
            if (btn) btn.classList.toggle('active', idx === indiceFonteAtual);
        });
    }

    if (btnFontDec) {
        btnFontDec.addEventListener('click', () => {
            if (indiceFonteAtual > 0) {
                aplicarTamanhoFonte(indiceFonteAtual - 1);
                exibirToast('Tamanho do texto diminuído (A-)', 'info');
            }
        });
    }

    if (btnFontReset) {
        btnFontReset.addEventListener('click', () => {
            aplicarTamanhoFonte(1);
            exibirToast('Tamanho do texto restaurado ao padrão', 'info');
        });
    }

    if (btnFontInc) {
        btnFontInc.addEventListener('click', () => {
            if (indiceFonteAtual < tamanhosFonte.length - 1) {
                aplicarTamanhoFonte(indiceFonteAtual + 1);
                exibirToast('Tamanho do texto aumentado (A+)', 'info');
            }
        });
    }

    // 1.3 Menu Mobile
    const btnMobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (btnMobileToggle && navMenu) {
        btnMobileToggle.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('open');
            btnMobileToggle.setAttribute('aria-expanded', isOpen);
            btnMobileToggle.textContent = isOpen ? '✕' : '☰';
        });

        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                btnMobileToggle.textContent = '☰';
            });
        });
    }

    /* ==========================================================================
       2. NAVEGAÇÃO ATIVA (Scroll Spy)
       ========================================================================== */
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a');

    function atualizarNavAtiva() {
        const scrollPos = window.scrollY + 120;

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollPos >= top && scrollPos < top + height) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', atualizarNavAtiva);
    atualizarNavAtiva();

    /* ==========================================================================
       3. MODAL DE AMPLIAÇÃO DE PROJETOS
       ========================================================================== */
    const modalOverlay = document.getElementById('modal-overlay');
    const modalProjectImage = document.getElementById('modal-project-image');
    const modalTitle = document.getElementById('modal-title');
    const modalDescription = document.getElementById('modal-description');
    const btnCloseModal = document.getElementById('btn-close-modal');

    const projectCards = document.querySelectorAll('.project-card');

    projectCards.forEach(card => {
        card.addEventListener('click', () => {
            const img = card.querySelector('.project-image-wrapper img');
            const title = card.querySelector('.project-info h4');
            const desc = card.querySelector('.project-info > p');

            if (modalProjectImage && img) {
                modalProjectImage.src = img.src;
                modalProjectImage.alt = img.alt;
            }
            if (modalTitle && title) {
                modalTitle.textContent = title.textContent;
            }
            if (modalDescription && desc) {
                modalDescription.textContent = desc.textContent;
            }

            if (modalOverlay) {
                modalOverlay.classList.add('open');
                modalOverlay.setAttribute('aria-hidden', 'false');
            }
            if (btnCloseModal) btnCloseModal.focus();
        });
    });

    function fecharModal() {
        if (!modalOverlay) return;
        modalOverlay.classList.remove('open');
        modalOverlay.setAttribute('aria-hidden', 'true');
    }

    if (btnCloseModal) {
        btnCloseModal.addEventListener('click', fecharModal);
    }

    if (modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                fecharModal();
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalOverlay && modalOverlay.classList.contains('open')) {
            fecharModal();
        }
    });

    /* ==========================================================================
       4. VALIDAÇÃO DE FORMULÁRIO
       ========================================================================== */
    const contactForm = document.getElementById('contact-form');
    const inputNome = document.getElementById('nome');
    const inputEmail = document.getElementById('email');
    const selectAssunto = document.getElementById('assunto');
    const inputMensagem = document.getElementById('mensagem');
    const checkTermos = document.getElementById('termos');
    const charCounter = document.getElementById('char-counter');
    const submissionsList = document.getElementById('submissions-list');

    const validadores = {
        nome: (valor) => {
            const v = valor.trim();
            if (v.length < 3) return 'O nome deve conter ao menos 3 caracteres.';
            if (!/^[A-Za-zÀ-ÖØ-öø-ÿ\s]+$/.test(v)) return 'O nome deve conter apenas letras e espaços.';
            return '';
        },
        email: (valor) => {
            const v = valor.trim();
            if (!v) return 'O e-mail é obrigatório.';
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(v)) return 'Informe um endereço de e-mail válido (ex: contato@exemplo.com).';
            return '';
        },
        assunto: (valor) => {
            if (!valor) return 'Por favor, selecione um assunto.';
            return '';
        },
        mensagem: (valor) => {
            const v = valor.trim();
            if (v.length < 15) return 'A mensagem deve conter pelo menos 15 caracteres.';
            return '';
        },
        termos: (elemento) => {
            if (!elemento.checked) return 'Você deve concordar para prosseguir.';
            return '';
        }
    };

    function validarCampo(campo, validador) {
        const errorEl = document.getElementById(`error-${campo.id}`);
        const valor = campo.type === 'checkbox' ? campo : campo.value;
        const mensagemErro = validador(valor);

        if (mensagemErro) {
            campo.classList.remove('is-valid');
            campo.classList.add('is-invalid');
            if (errorEl) {
                errorEl.textContent = mensagemErro;
                errorEl.classList.add('visible');
            }
            return false;
        } else {
            campo.classList.remove('is-invalid');
            campo.classList.add('is-valid');
            if (errorEl) {
                errorEl.textContent = '';
                errorEl.classList.remove('visible');
            }
            return true;
        }
    }

    if (inputNome) {
        inputNome.addEventListener('input', () => validarCampo(inputNome, validadores.nome));
        inputNome.addEventListener('blur', () => validarCampo(inputNome, validadores.nome));
    }

    if (inputEmail) {
        inputEmail.addEventListener('input', () => validarCampo(inputEmail, validadores.email));
        inputEmail.addEventListener('blur', () => validarCampo(inputEmail, validadores.email));
    }

    if (selectAssunto) {
        selectAssunto.addEventListener('change', () => validarCampo(selectAssunto, validadores.assunto));
    }

    if (checkTermos) {
        checkTermos.addEventListener('change', () => validarCampo(checkTermos, validadores.termos));
    }

    if (inputMensagem && charCounter) {
        const maxCaracteres = 500;
        inputMensagem.addEventListener('input', () => {
            const digitados = inputMensagem.value.length;
            const restantes = maxCaracteres - digitados;

            charCounter.textContent = `${digitados} / ${maxCaracteres} caracteres`;
            charCounter.classList.toggle('warning', restantes <= 80 && restantes > 20);
            charCounter.classList.toggle('limit', restantes <= 20);

            validarCampo(inputMensagem, validadores.mensagem);
        });

        inputMensagem.addEventListener('blur', () => validarCampo(inputMensagem, validadores.mensagem));
    }

    if (contactForm) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault();

            const isNomeValido = validarCampo(inputNome, validadores.nome);
            const isEmailValido = validarCampo(inputEmail, validadores.email);
            const isAssuntoValido = validarCampo(selectAssunto, validadores.assunto);
            const isMensagemValida = validarCampo(inputMensagem, validadores.mensagem);
            const isTermosValidos = validarCampo(checkTermos, validadores.termos);

            const isFormValido = isNomeValido && isEmailValido && isAssuntoValido && isMensagemValida && isTermosValidos;

            if (!isFormValido) {
                exibirToast('Por favor, corrija os erros sinalizados no formulário.', 'error');
                const primeiroInvalido = contactForm.querySelector('.is-invalid');
                if (primeiroInvalido) primeiroInvalido.focus();
                return;
            }

            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const textoOriginal = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span>⏳ Enviando mensagem...</span>';

            setTimeout(() => {
                if (submissionsList) {
                    const agora = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
                    const novoItem = document.createElement('div');
                    novoItem.className = 'submission-item';
                    novoItem.innerHTML = `
                        <div>
                            <strong>${inputNome.value.trim()}</strong> 
                            <span style="color: var(--text-light); font-size: 0.8rem;">(${inputEmail.value.trim()})</span>
                            <p style="margin-top: 0.2rem; color: var(--text-main);">${inputMensagem.value.trim().substring(0, 60)}...</p>
                        </div>
                        <span style="font-size: 0.75rem; color: var(--text-light); white-space: nowrap;">${agora}</span>
                    `;
                    submissionsList.prepend(novoItem);
                }

                contactForm.reset();
                [inputNome, inputEmail, selectAssunto, inputMensagem, checkTermos].forEach(campo => {
                    campo.classList.remove('is-valid', 'is-invalid');
                });
                if (charCounter) {
                    charCounter.textContent = '0 / 500 caracteres';
                    charCounter.className = 'char-counter';
                }

                submitBtn.disabled = false;
                submitBtn.innerHTML = textoOriginal;

                exibirToast('Mensagem enviada com sucesso! Obrigado pelo contato.', 'success');
            }, 800);
        });
    }

    /* ==========================================================================
       5. CONSULTA VIA CEP E HISTÓRICO LOCAL
       ========================================================================== */
    const cepForm = document.getElementById('cep-form');
    const cepInput = document.getElementById('cep-input');
    const cepSubmit = document.getElementById('cep-submit');
    const cepStatus = document.getElementById('cep-status');
    const cepResult = document.getElementById('cep-result');
    const cepHistoryList = document.getElementById('cep-history-list');
    const cepHistoryEmpty = document.getElementById('cep-history-empty');
    const clearCepHistory = document.getElementById('clear-cep-history');
    const cepHistoryKey = 'josias-portfolio-cep-history';
    const cepHistoryLimit = 8;
    let cepHistory = [];

    function setCepStatus(message, isError = false) {
        if (!cepStatus) return;
        cepStatus.textContent = message;
        cepStatus.classList.toggle('is-error', isError);
    }

    function formatarCep(cep) {
        return `${cep.slice(0, 5)}-${cep.slice(5)}`;
    }

    function carregarHistoricoCep() {
        let savedHistory;
        try {
            savedHistory = localStorage.getItem(cepHistoryKey);
        } catch (error) {
            console.error('Não foi possível acessar o histórico de CEP salvo.', error);
            setCepStatus('O navegador não permitiu acessar o histórico salvo.', true);
            return [];
        }

        if (!savedHistory) return [];

        try {
            const parsedHistory = JSON.parse(savedHistory);
            if (!Array.isArray(parsedHistory)) {
                throw new TypeError('O histórico salvo não é uma lista.');
            }
            return parsedHistory.filter(item =>
                item &&
                /^\d{8}$/.test(item.cep) &&
                typeof item.localidade === 'string' &&
                typeof item.uf === 'string'
            ).slice(0, cepHistoryLimit);
        } catch (error) {
            console.error('Não foi possível interpretar o histórico de CEP salvo.', error);
            setCepStatus('O histórico salvo está inválido e não pôde ser carregado.', true);
            return [];
        }
    }

    function mostrarEndereco(endereco, salvo = false) {
        if (!cepResult) return;

        const title = document.createElement('h3');
        title.textContent = salvo ? 'Endereço salvo' : 'Endereço encontrado';

        const address = document.createElement('dl');
        address.className = 'cep-address';
        const campos = [
            ['CEP', formatarCep(endereco.cep)],
            ['Logradouro', endereco.logradouro],
            ['Complemento', endereco.complemento],
            ['Bairro', endereco.bairro],
            ['Cidade', endereco.localidade],
            ['UF', endereco.uf]
        ];

        campos.forEach(([label, value]) => {
            if (!value) return;
            const item = document.createElement('div');
            const term = document.createElement('dt');
            const description = document.createElement('dd');
            term.textContent = label;
            description.textContent = value;
            item.append(term, description);
            address.appendChild(item);
        });

        cepResult.replaceChildren(title, address);
        cepResult.hidden = false;
    }

    function renderizarHistoricoCep() {
        if (!cepHistoryList) return;
        cepHistoryList.replaceChildren();

        cepHistory.forEach(endereco => {
            const item = document.createElement('li');
            const button = document.createElement('button');
            const cidade = [endereco.localidade, endereco.uf].filter(Boolean).join('/');
            const data = endereco.consultadoEm
                ? new Date(endereco.consultadoEm).toLocaleString('pt-BR')
                : '';

            button.type = 'button';
            button.textContent = `${formatarCep(endereco.cep)} — ${cidade}${data ? ` · ${data}` : ''}`;
            button.addEventListener('click', () => {
                if (cepInput) cepInput.value = formatarCep(endereco.cep);
                mostrarEndereco(endereco, true);
                setCepStatus('Endereço carregado do histórico, sem nova consulta à API.');
            });

            item.appendChild(button);
            cepHistoryList.appendChild(item);
        });

        if (cepHistoryEmpty) cepHistoryEmpty.hidden = cepHistory.length > 0;
        if (clearCepHistory) clearCepHistory.hidden = cepHistory.length === 0;
    }

    if (cepForm && cepInput && cepSubmit) {
        cepHistory = carregarHistoricoCep();
        renderizarHistoricoCep();

        if (cepHistory.length > 0) {
            cepInput.value = formatarCep(cepHistory[0].cep);
            mostrarEndereco(cepHistory[0], true);
            if (!cepStatus || !cepStatus.classList.contains('is-error')) {
                setCepStatus('Último endereço recuperado do histórico salvo neste navegador.');
            }
        }

        cepInput.addEventListener('input', () => {
            const digits = cepInput.value.replace(/\D/g, '').slice(0, 8);
            cepInput.value = digits.length > 5
                ? `${digits.slice(0, 5)}-${digits.slice(5)}`
                : digits;
        });

        cepForm.addEventListener('submit', async event => {
            event.preventDefault();
            const cep = cepInput.value.replace(/\D/g, '');

            if (!/^\d{8}$/.test(cep)) {
                if (cepResult) cepResult.hidden = true;
                setCepStatus('Digite um CEP válido com 8 números.', true);
                cepInput.focus();
                return;
            }

            const cachedAddress = cepHistory.find(item => item.cep === cep);
            if (cachedAddress) {
                mostrarEndereco(cachedAddress, true);
                setCepStatus('Endereço carregado do histórico, sem nova consulta à API.');
                return;
            }

            cepSubmit.disabled = true;
            cepSubmit.textContent = 'Consultando...';
            cepForm.setAttribute('aria-busy', 'true');
            if (cepResult) cepResult.hidden = true;
            setCepStatus('Consultando a API ViaCEP...');

            try {
                const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
                if (!response.ok) {
                    throw new Error(`A API ViaCEP respondeu com status ${response.status}.`);
                }

                const data = await response.json();
                if (data.erro) {
                    setCepStatus('CEP não encontrado. Confira os números e tente novamente.', true);
                    return;
                }

                const endereco = {
                    cep,
                    logradouro: data.logradouro || '',
                    complemento: data.complemento || '',
                    bairro: data.bairro || '',
                    localidade: data.localidade || '',
                    uf: data.uf || '',
                    consultadoEm: new Date().toISOString()
                };
                cepHistory = [
                    endereco,
                    ...cepHistory.filter(item => item.cep !== cep)
                ].slice(0, cepHistoryLimit);

                mostrarEndereco(endereco);
                renderizarHistoricoCep();
                setCepStatus('Consulta concluída. Endereço salvo no histórico deste navegador.');

                try {
                    localStorage.setItem(cepHistoryKey, JSON.stringify(cepHistory));
                } catch (error) {
                    console.error('Não foi possível salvar o histórico de CEP.', error);
                    setCepStatus('Consulta concluída, mas o navegador não permitiu salvar o histórico.', true);
                }
            } catch (error) {
                console.error('Falha ao consultar a API ViaCEP.', error);
                setCepStatus('Não foi possível consultar a API. Verifique sua conexão e tente novamente.', true);
            } finally {
                cepSubmit.disabled = false;
                cepSubmit.textContent = 'Consultar';
                cepForm.removeAttribute('aria-busy');
            }
        });
    }

    if (clearCepHistory) {
        clearCepHistory.addEventListener('click', () => {
            try {
                localStorage.removeItem(cepHistoryKey);
                cepHistory = [];
                renderizarHistoricoCep();
                if (cepResult) cepResult.hidden = true;
                if (cepInput) cepInput.value = '';
                setCepStatus('Histórico de consultas removido deste navegador.');
            } catch (error) {
                console.error('Não foi possível limpar o histórico de CEP.', error);
                setCepStatus('Não foi possível limpar o histórico salvo.', true);
            }
        });
    }

    /* ==========================================================================
       6. ANIMAÇÕES DE ENTRADA (Intersection Observer)
       ========================================================================== */
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const animateOnScroll = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                animateOnScroll.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Aplica animação a cards e seções
    document.querySelectorAll(
        '.about-card, .skill-group, .project-card, .cep-lookup-card, .experience-card, .contact-link'
    ).forEach(el => {
        el.classList.add('animate-target');
        animateOnScroll.observe(el);
    });

    // CSS para animação via JS
    const animStyle = document.createElement('style');
    animStyle.textContent = `
        .animate-target {
            opacity: 0;
            transform: translateY(20px);
            transition: opacity 0.5s ease, transform 0.5s ease;
        }
        .animate-target.animate-in {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(animStyle);

    /* ==========================================================================
       7. TOAST NOTIFICATIONS
       ========================================================================== */
    function exibirToast(mensagem, tipo = 'info') {
        let container = document.getElementById('toast-container');
        if (!container) {
            container = document.createElement('div');
            container.id = 'toast-container';
            container.className = 'toast-container';
            document.body.appendChild(container);
        }

        const toast = document.createElement('div');
        toast.className = `toast toast-${tipo}`;

        const icones = {
            success: '✓',
            error: '!',
            info: 'i'
        };

        toast.innerHTML = `
            <span class="toast-icon">${icones[tipo] || 'i'}</span>
            <span>${mensagem}</span>
        `;

        container.appendChild(toast);

        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 4000);
    }
});
