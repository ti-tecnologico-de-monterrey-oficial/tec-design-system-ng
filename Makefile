## Compare 2 branches, if the last commit from the frist branch is on the second one
## make check-branch DS01-XXXXXX feature-prod;

SHELL := sh

ifeq ($(firstword $(MAKECMDGOALS)),check-branch)
branch_args := $(wordlist 2,3,$(MAKECMDGOALS))
ifneq ($(branch_args),)
ifneq ($(words $(MAKECMDGOALS)),3)
$(error Uso: make check-branch rama-origen rama-destino)
endif
ifneq ($(strip $(SOURCE)$(TARGET)),)
$(error Usa dos ramas o las variables SOURCE y TARGET)
endif
SOURCE := $(word 1,$(branch_args))
TARGET := $(word 2,$(branch_args))

# Make reads positional branch names as additional goals.
MAKEFLAGS += -r
.DEFAULT:
	@:
endif
endif

export SOURCE TARGET

.PHONY: check-branch
check-branch:
	@if [ -z "$$SOURCE" ] || [ -z "$$TARGET" ]; then \
		printf 'Uso: make check-branch rama-origen rama-destino\n' >&2; \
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
		0) printf "Si. La rama '%s' contiene el último commit de '%s'.\n" "$$TARGET" "$$SOURCE" ;; \
		1) printf "No. La rama '%s' no contiene el último commit de '%s'.\n" "$$TARGET" "$$SOURCE" ;; \
		*) printf 'Git no completó la verificación. Revisa el error anterior.\n' >&2; exit "$$status" ;; \
	esac

##
