SHELL := sh

export SOURCE TARGET

.PHONY: check-branch
check-branch:
	@if [ -z "$$SOURCE" ] || [ -z "$$TARGET" ]; then \
		printf 'Uso: make check-branch SOURCE=rama-origen TARGET=rama-destino\n' >&2; \
		exit 2; \
	fi; \
	if ! source_commit=$$(git rev-parse --verify --end-of-options "$$SOURCE^{commit}") || \
	   ! target_commit=$$(git rev-parse --verify --end-of-options "$$TARGET^{commit}"); then \
		printf 'Git no completó la verificación. Revisa el error anterior.\n' >&2; \
		exit 2; \
	fi; \
	git merge-base --is-ancestor "$$source_commit" "$$target_commit"; \
	status=$$?; \
	case $$status in \
		0) printf "Si. La rama '%s' contiene el ultimo commit de '%s'.\n" "$$TARGET" "$$SOURCE" ;; \
		1) printf "No. La rama '%s' no contiene el ultimo commit de '%s'.\n" "$$TARGET" "$$SOURCE" ;; \
		*) printf 'Git no completó la verificación. Revisa el error anterior.\n' >&2; exit "$$status" ;; \
	esac
