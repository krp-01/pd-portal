Pachet modificat - Finalizare test catre portal evaluator

Contine:
1. evaluator-portal-nou/ - portalul evaluator actualizat
2. diicot_test_intern/ - test candidat DIICOT actualizat
3. pd_haos_test_intrebari_grele/ - test candidat PD actualizat
4. test-penitenciar-v2/ - test candidat Penitenciar actualizat

Ce s-a schimbat:
- La candidat, butonul de generare link a fost inlocuit cu „Finalizeaza testul”.
- Dupa apasare, testul este salvat automat in portalul evaluator la categoria „Teste in asteptare”.
- In Dashboard nu mai exista zona de adaugare manuala prin cod/link.
- Dupa corectare, butonul „Corectare finalizata” muta testul in „Teste Corectate”.

Important pentru GitHub Pages:
Pentru varianta statica, transmiterea automata functioneaza prin localStorage, deci testele si portalul trebuie accesate pe acelasi domeniu/origin. Exemplu: toate sub https://krp-01.github.io/ in repository-uri diferite. Pentru trimitere reala intre dispozitive diferite este necesar backend/baza de date.
